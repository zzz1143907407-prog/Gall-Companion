# pc_side_full.py
# UNO -> PC: 串口发重量 W:xxx
# PC: 摄像头拍照 -> Teachable Machine (TFLite) 识别 -> Flask 营养库 -> 风险等级 -> 回写 UNO 点灯

import os
import re
import time
import json
import requests
import serial
import cv2

# 如果你用的是 tflite_runtime（轻量）可改成：from tflite_runtime.interpreter import Interpreter
from tensorflow.lite.python.interpreter import Interpreter


# =========================
# 1) 配置区（你一般只改这里）
# =========================
SERIAL_PORT = "COM5"
BAUD_RATE = 9600  # 必须和 Arduino 代码 Serial.begin(...) 一致

NUTRITION_API = "http://127.0.0.1:5000/api/nutrition"
PUSH_API = "http://127.0.0.1:5000/api/push"


# Teachable Machine TFLite 模型文件夹
TM_DIR = r"C:\NutritionWebClient\tm_food"
TFLITE_MODEL_PATH = os.path.join(TM_DIR, "model.tflite")
TFLITE_LABELS_PATH = os.path.join(TM_DIR, "labels.txt")

# 抓拍保存位置（作品集也可展示）
CAPTURE_PATH = os.path.join(TM_DIR, "last_food_capture.jpg")

# 摄像头 index（0 不行就改 1 / 2）
CAMERA_INDEX = 0

# 识别阈值：低于这个置信度，转人工输入
CONFIDENCE_THRESHOLD = 0.85

# 防止终端刷屏：重量变化小于这个值就不打印/不触发
WEIGHT_CHANGE_EPS = 2.0

# 判空阈值：<= 1g 认为拿走
EMPTY_WEIGHT_G = 1.0

# 你现在数据库 name 就是 White Rice / Baguette
TM_LABEL_TO_DBNAME = {
    "White Rice": "White Rice",
    "Baguette": "Baguette",
}

# 风险规则（草模演示：你可以按胆结石项目调整）
# 示例：饱和脂肪 > 5g => HIGH；胆固醇 > 200mg => MED；否则 LOW
SAT_FAT_HIGH_G = 5.0
CHOLESTEROL_MED_MG = 200.0


# =========================
# 2) 工具函数
# =========================
def normalize_tm_label(label: str) -> str:
    """
    解决你遇到的关键问题：
    Teachable Machine labels.txt 可能是 '0 White Rice' 这种带编号的行
    这里统一清洗成 'White Rice'
    """
    if not label:
        return ""
    label = label.replace("\ufeff", "").replace("\xa0", " ").strip()
    label = re.sub(r"^\d+\s+", "", label)  # 去掉开头数字+空格
    return label


def load_labels(path: str):
    if not os.path.exists(path):
        raise FileNotFoundError(f"labels.txt 不存在：{path}")
    with open(path, "r", encoding="utf-8") as f:
        lines = [line.strip() for line in f.readlines()]
    # 有的 labels.txt 会有空行
    lines = [x for x in lines if x]
    return lines


def send_risk_to_arduino(ser: serial.Serial, risk: str):
    """
    协议：PC -> UNO
    R:LOW / R:MED / R:HIGH / R:NONE
    """
    msg = f"R:{risk}\n"
    try:
        ser.write(msg.encode("utf-8"))
        print(f"[PC] → 发送给 Arduino: {msg.strip()}")
    except Exception as e:
        print("[PC] ⚠️ 发送串口失败：", e)


def fetch_nutrition(food_name: str, weight_g: float):
    """
    请求 Flask：/api/nutrition?food=xxx&weight=yyy
    成功返回 dict；失败返回 None
    """
    try:
        r = requests.get(NUTRITION_API, params={"food": food_name, "weight": weight_g}, timeout=5)
    except Exception as e:
        print("[PC] ❌ 请求营养库失败：", e)
        return None

    if r.status_code != 200:
        print(f"[PC] ❌ 营养库返回状态码：{r.status_code}")
        try:
            print("[PC] 响应内容：", json.dumps(r.json(), ensure_ascii=False, indent=2))
        except Exception:
            print("[PC] 响应文本：", r.text)
        return None

    data = r.json()
    if not data.get("ok"):
        print("[PC] ❌ 营养库返回 ok=false：", data)
        return None

    return data.get("data")


def classify_risk(nutrition: dict) -> str:
    """
    草模演示版风险判定：你可以随时换规则
    """
    sat = float(nutrition.get("saturated_fats_g", 0) or 0)
    chol = float(nutrition.get("cholesterol_mg", 0) or 0)

    if sat >= SAT_FAT_HIGH_G:
        return "HIGH"
    if chol >= CHOLESTEROL_MED_MG:
        return "MED"
    return "LOW"


def print_nutrition(nutrition: dict, current_food_dbname: str):
    print("\n[PC] === 本次摄入营养信息 ===")
    print(f"食物： {nutrition.get('food', current_food_dbname)}")
    print(f"重量 (g)： {nutrition.get('weight_g', 0):.1f}")
    print(f"能量 (kcal)： {nutrition.get('calories_kcal', 0):.1f}")
    print(f"总脂肪 (g)： {nutrition.get('total_fat_g', 0):.1f}")
    print(f"饱和脂肪 (g)： {nutrition.get('saturated_fats_g', 0):.1f}")
    print(f"胆固醇 (mg)： {nutrition.get('cholesterol_mg', 0):.1f}")
    print(f"蛋白质 (g)： {nutrition.get('protein_g', 0):.1f}")
    print(f"碳水 (g)： {nutrition.get('carbohydrates_g', 0):.1f}")
    print(f"膳食纤维 (g)： {nutrition.get('dietary_fiber_g', 0):.1f}")
    print("[PC] ==============================\n")

def push_status_to_flask(payload: dict):
    try:
        r = requests.post(PUSH_API, json=payload, timeout=3)
        if r.status_code != 200:
            print("[PC] ⚠️ push failed:", r.status_code, r.text[:120])
    except Exception as e:
        print("[PC] ⚠️ push exception:", e)


def manual_input_food_dbname():
    """
    你要求：选择食物时不要把“米饭/法棍”单独列出来，
    直接让用户输入数据库的完整 name
    """
    print("[PC] 📝 回退到手动模式：请直接输入数据库里的完整 food name")
    print("[PC] 提示：可在浏览器打开 127.0.0.1:5000 搜索后复制第一列 name")
    food = input("[PC] 请输入食物名称（必须与数据库 name 完全一致）：").strip()
    return food


# =========================
# 3) Teachable Machine TFLite 推理
# =========================
def tflite_load():
    if not os.path.exists(TFLITE_MODEL_PATH):
        raise FileNotFoundError(f"model.tflite 不存在：{TFLITE_MODEL_PATH}")
    labels_raw = load_labels(TFLITE_LABELS_PATH)
    # labels.txt 可能是 "0 White Rice" 这种带编号
    labels = [normalize_tm_label(x) for x in labels_raw]

    interpreter = Interpreter(model_path=TFLITE_MODEL_PATH)
    interpreter.allocate_tensors()

    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()

    # 记录输入尺寸
    in_shape = input_details[0]["shape"]  # e.g. [1, 224, 224, 3]
    in_h, in_w = int(in_shape[1]), int(in_shape[2])

    return interpreter, input_details, output_details, labels, in_w, in_h


def tflite_predict(interpreter, input_details, output_details, labels, frame_bgr, in_w, in_h):
    """
    frame_bgr: OpenCV 读到的 BGR 图
    返回 (label, confidence)
    """
    # resize + BGR->RGB
    img = cv2.resize(frame_bgr, (in_w, in_h), interpolation=cv2.INTER_AREA)
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    # TM 输出一般需要 float32 [0,1] 或 [-1,1]，这里用 [0,1] 版本
    x = img.astype("float32") / 255.0
    x = x.reshape(1, in_h, in_w, 3)

    interpreter.set_tensor(input_details[0]["index"], x)
    interpreter.invoke()
    y = interpreter.get_tensor(output_details[0]["index"])[0]  # shape: [num_classes]

    # 取最大概率
    best_i = int(y.argmax())
    conf = float(y[best_i])
    label = labels[best_i] if best_i < len(labels) else str(best_i)

    return label, conf


def recognize_food_with_camera_and_tflite(interpreter, input_details, output_details, labels, in_w, in_h):
    """
    打开摄像头，按 C 抓拍并识别；按 Q 退出并返回空字符串。
    识别后：支持 Y/N 确认
      - Y：用识别结果（自动映射到数据库 name）
      - N：返回空 -> 走手动输入
    """
    print("[PC] 📷 打开摄像头进行识别...")
    cap = cv2.VideoCapture(CAMERA_INDEX)
    if not cap.isOpened():
        print("[PC] ❌ 摄像头打开失败。可能被占用/索引不对（试试 CAMERA_INDEX=1）")
        return ""

    print("\n[PC] 摄像头已打开：按 c 拍照识别；按 q 退出识别并回退手动输入。")

    while True:
        ret, frame = cap.read()
        if not ret:
            continue

        cv2.imshow("Food Camera (press C to capture, Q to quit)", frame)
        key = cv2.waitKey(1) & 0xFF

        if key == ord("q"):
            cap.release()
            cv2.destroyAllWindows()
            print("[PC] 退出识别，回退手动输入。")
            return ""

        if key == ord("c"):
            # 保存抓拍
            try:
                cv2.imwrite(CAPTURE_PATH, frame)
                print(f"[PC] 已保存抓拍：{CAPTURE_PATH}")
            except Exception as e:
                print("[PC] ⚠️ 保存抓拍失败：", e)

            # TFLite 推理
            label, conf = tflite_predict(interpreter, input_details, output_details, labels, frame, in_w, in_h)

            # 置信度判断
            if conf < CONFIDENCE_THRESHOLD:
                print(f"[PC] ⚠️ 识别不够确定（conf={conf:.2f} < {CONFIDENCE_THRESHOLD}），回退手动输入。")
                cap.release()
                cv2.destroyAllWindows()
                return ""

            print(f"[PC] 🤖 TM识别：{label} (confidence={conf:.2f})")

            # Y/N 确认
            yn = input(f"[PC] 确认使用该识别结果 '{label}' 吗？(Y/N): ").strip().lower()
            if yn == "y":
                # 映射到数据库 name（你现在 1:1）
                food_dbname = TM_LABEL_TO_DBNAME.get(label, label)
                cap.release()
                cv2.destroyAllWindows()
                return food_dbname
            else:
                print("[PC] ↩️ 用户否决识别结果，回退手动输入。")
                cap.release()
                cv2.destroyAllWindows()
                return ""


# =========================
# 4) 主程序（串口状态机）
# =========================
def main():
    # 1) 载入 TFLite
    print("[PC] ✅ 正在加载 Teachable Machine TFLite 模型...")
    interpreter, input_details, output_details, labels, in_w, in_h = tflite_load()
    print("[PC] ✅ 模型加载完成。labels =", labels)

    # 2) 连接串口
    print("[PC] 正在连接串口...", SERIAL_PORT)
    try:
        ser = serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1)
    except Exception as e:
        print("[PC] ❌ 串口连接失败：", e)
        return

    print("[PC] ✅ 串口连接成功！")
    print("[PC] 请确保 NutritionWeb (app.py) 已运行在 127.0.0.1:5000")
    print("[PC] 等待 Arduino 发送 W:xxx ...\n")

    current_food_dbname = None   # 当前食物（数据库 name）
    last_print_weight = None
    prev_state = None            # EMPTY / HAS_WEIGHT

    while True:
        try:
            line = ser.readline().decode(errors="ignore").strip()
        except Exception:
            continue

        if not line:
            continue

        if not line.startswith("W:"):
            continue

        try:
            weight_g = float(line[2:])
        except ValueError:
            continue

        # 状态判断（是否空）
        if weight_g <= EMPTY_WEIGHT_G:
            current_state = "EMPTY"
        else:
            current_state = "HAS_WEIGHT"

        # 只有状态变化时提示
        if current_state != prev_state:
            if current_state == "EMPTY":
                print("\n[PC] 🍽️ 台面空了（≤1g），等待放置食物...")
            else:
                print(f"\n[PC] ⚖️ 检测到重量：{weight_g:.1f} g（准备识别食物）")
            prev_state = current_state

        # 情况 A：空 -> 熄灯 + 清空
        if weight_g <= EMPTY_WEIGHT_G:
            if current_food_dbname is not None:
                print("[PC] 检测到食物移开，熄灭指示灯")
                send_risk_to_arduino(ser, "NONE")
                current_food_dbname = None
            last_print_weight = weight_g
            continue

        # 情况 B：有重量但已经识别过 -> 不重复（避免刷屏）
        # 如果你希望重量变化很大时重新识别，可以在这里加判断
        if current_food_dbname is not None:
            # 可选：减少终端刷屏（重量变化很小就不打印）
            if last_print_weight is None or abs(weight_g - last_print_weight) >= WEIGHT_CHANGE_EPS:
                print(f"[PC] 当前食物：{current_food_dbname}（已识别），重量 {weight_g:.1f} g（不重复识别）")
                last_print_weight = weight_g
            continue

        # 情况 C：第一次检测到有重量 -> 开摄像头识别
        food_dbname = recognize_food_with_camera_and_tflite(
            interpreter, input_details, output_details, labels, in_w, in_h
        )

        # 识别失败 / 否决 -> 手动输入
        if not food_dbname:
            food_dbname = manual_input_food_dbname()

        if not food_dbname:
            print("[PC] ⚠️ 未选择食物，本次不计算营养，不点灯。")
            send_risk_to_arduino(ser, "NONE")
            continue

        current_food_dbname = food_dbname

        # 请求营养库
        nutrition = fetch_nutrition(current_food_dbname, weight_g)
        if nutrition is None:
            print("[PC] ❌ 未能获取营养信息（可能 food name 不匹配数据库），本次不点灯。")
            send_risk_to_arduino(ser, "NONE")
            current_food_dbname = None
            last_print_weight = weight_g
            continue

        # 打印营养信息
        print_nutrition(nutrition, current_food_dbname)

        # 风险等级 + 点灯
        risk = classify_risk(nutrition)
        print(f"[PC] ✅ 计算风险等级：{risk}")
        send_risk_to_arduino(ser, risk)

        last_print_weight = weight_g
        # 等到用户把食物拿走（<=1g）时，current_food_dbname 会被清空


if __name__ == "__main__":
    main()
