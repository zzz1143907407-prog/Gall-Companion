
# ============================================================
# Gall Companion - PC Side
#
# UNO -> PC:
#   W:120
#
# PC -> UNO:
#   R:HIGH
#   R:MEDIUM
#   R:LOW
#   R:NONE
#
# Workflow:
# Arduino -> Weight -> Camera -> TFLite
# -> Flask Nutrition API -> Risk Classification -> Arduino LED
#
# Supports:
#   1. Windows / macOS
#   2. Arduino hardware serial mode
#   3. Terminal simulation mode
# ============================================================

import os
import re
import json
import platform
from pathlib import Path

import requests
import serial
import cv2

from tensorflow.lite.python.interpreter import Interpreter


# ============================================================
# 1. Configuration
# ============================================================

BASE_DIR = Path(__file__).resolve().parent

TM_DIR = BASE_DIR / "tm_food"

TFLITE_MODEL_PATH = TM_DIR / "model.tflite"
TFLITE_LABELS_PATH = TM_DIR / "labels.txt"
CAPTURE_PATH = TM_DIR / "last_food_capture.jpg"

# Flask API
NUTRITION_API = "http://127.0.0.1:5000/api/nutrition"
PUSH_API = "http://127.0.0.1:5000/api/push"

# Serial
BAUD_RATE = 9600

SERIAL_MODE = os.getenv(
    "NUTRITION_SERIAL_MODE",
    "hardware"
).lower()

if platform.system() == "Windows":
    SERIAL_PORT = os.getenv(
        "NUTRITION_SERIAL_PORT",
        "COM5"
    )
else:
    SERIAL_PORT = os.getenv(
        "NUTRITION_SERIAL_PORT",
        ""
    )

# Camera
CAMERA_INDEX = int(
    os.getenv("NUTRITION_CAMERA_INDEX", "0")
)

# Recognition
CONFIDENCE_THRESHOLD = 0.85

# Weight
EMPTY_WEIGHT_G = 1.0
WEIGHT_CHANGE_EPS = 2.0

# Teachable Machine labels -> database names
TM_LABEL_TO_DBNAME = {
    "White Rice": "White Rice",
    "Baguette": "Baguette",
}

# Risk thresholds
SAT_FAT_HIGH_G = 5.0
CHOLESTEROL_MED_MG = 200.0


# ============================================================
# 2. Terminal Serial Simulation
# ============================================================

class ConsoleSerial:
    """
    Simulate Arduino serial communication.

    Enter:
        W:120
        W:85
        W:0

    Enter Q to quit.
    """

    def __init__(self):
        self.is_open = True

        print("\n========== SERIAL SIMULATION MODE ==========")
        print("[PC] Arduino is not connected.")
        print("[PC] Enter simulated weight messages:")
        print("     W:120")
        print("     W:85")
        print("     W:0")
        print("[PC] Enter Q to quit.")
        print("============================================\n")

    def readline(self):

        if not self.is_open:
            return b""

        try:
            line = input("[模拟 Arduino] > ").strip()

        except EOFError:
            self.close()
            return b""

        if line.upper() == "Q":
            self.close()
            return b""

        return (line + "\n").encode("utf-8")

    def write(self, data):

        message = data.decode(
            "utf-8",
            errors="ignore"
        ).strip()

        print(
            f"[模拟 Arduino] 收到 PC 指令：{message}"
        )

        return len(data)

    def close(self):

        self.is_open = False

        print("[模拟串口] 已关闭。")


# ============================================================
# 3. Serial Connection
# ============================================================

def connect_serial():

    if SERIAL_MODE == "simulation":
        return ConsoleSerial()

    if SERIAL_MODE != "hardware":

        raise ValueError(
            "NUTRITION_SERIAL_MODE must be "
            "'hardware' or 'simulation'."
        )

    if not SERIAL_PORT:

        print("[PC] ❌ 尚未设置 Arduino 串口。")

        from serial.tools import list_ports

        ports = list(list_ports.comports())

        print("\n[PC] 当前检测到的串口设备：")

        if not ports:
            print("没有发现串口设备。")

        else:
            for port in ports:
                print(
                    f"  {port.device} - {port.description}"
                )

        print("\n[PC] macOS 设置示例：")

        print(
            'export NUTRITION_SERIAL_PORT="/dev/cu.usbmodemXXXX"'
        )

        print("\n[PC] 暂时使用模拟模式：")

        print(
            'export NUTRITION_SERIAL_MODE="simulation"'
        )

        return None

    print(
        f"[PC] 正在连接 Arduino：{SERIAL_PORT}"
    )

    try:

        ser = serial.Serial(
            SERIAL_PORT,
            BAUD_RATE,
            timeout=1
        )

        print("[PC] ✅ Arduino 串口连接成功！")

        return ser

    except Exception as e:

        print("[PC] ❌ 串口连接失败：", e)

        return None


# ============================================================
# 4. Send Risk Level to Arduino
# ============================================================

def send_risk_to_arduino(ser, risk):

    allowed_risks = {
        "LOW",
        "MEDIUM",
        "HIGH",
        "NONE"
    }

    if risk not in allowed_risks:

        print("[PC] ⚠️ 无效风险等级：", risk)

        return

    message = f"R:{risk}\n"

    try:

        ser.write(
            message.encode("utf-8")
        )

        print(
            f"[PC] → Arduino: {message.strip()}"
        )

    except Exception as e:

        print(
            "[PC] ⚠️ Arduino 指令发送失败：",
            e
        )


# ============================================================
# 5. Load Teachable Machine Model
# ============================================================

def normalize_tm_label(label):

    if not label:
        return ""

    label = label.replace("\ufeff", "")
    label = label.replace("\xa0", " ").strip()

    label = re.sub(
        r"^\d+\s+",
        "",
        label
    )

    return label


def load_labels(path):

    if not path.exists():

        raise FileNotFoundError(
            f"labels.txt 不存在：{path}"
        )

    with open(
        path,
        "r",
        encoding="utf-8"
    ) as f:

        lines = f.readlines()

    return [
        normalize_tm_label(line)
        for line in lines
        if line.strip()
    ]


def tflite_load():

    if not TFLITE_MODEL_PATH.exists():

        raise FileNotFoundError(
            f"model.tflite 不存在：{TFLITE_MODEL_PATH}"
        )

    labels = load_labels(
        TFLITE_LABELS_PATH
    )

    interpreter = Interpreter(
        model_path=str(TFLITE_MODEL_PATH)
    )

    interpreter.allocate_tensors()

    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()

    input_shape = input_details[0]["shape"]

    input_height = int(input_shape[1])
    input_width = int(input_shape[2])

    output_shape = output_details[0]["shape"]

    if len(labels) != int(output_shape[-1]):

        print(
            "[PC] ⚠️ 标签数量与模型输出类别数量不一致：",
            len(labels),
            output_shape
        )

    return (
        interpreter,
        input_details,
        output_details,
        labels,
        input_width,
        input_height
    )


# ============================================================
# 6. TFLite Prediction
# ============================================================

def tflite_predict(
    interpreter,
    input_details,
    output_details,
    labels,
    frame,
    input_width,
    input_height
):

    image = cv2.resize(
        frame,
        (input_width, input_height),
        interpolation=cv2.INTER_AREA
    )

    image = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2RGB
    )

    image = image.astype("float32") / 255.0

    image = image.reshape(
        1,
        input_height,
        input_width,
        3
    )

    interpreter.set_tensor(
        input_details[0]["index"],
        image
    )

    interpreter.invoke()

    predictions = interpreter.get_tensor(
        output_details[0]["index"]
    )[0]

    best_index = int(
        predictions.argmax()
    )

    confidence = float(
        predictions[best_index]
    )

    if best_index < len(labels):
        label = labels[best_index]
    else:
        label = str(best_index)

    return label, confidence


# ============================================================
# 7. Camera
# ============================================================

def open_camera():

    if platform.system() == "Darwin":

        camera = cv2.VideoCapture(
            CAMERA_INDEX,
            cv2.CAP_AVFOUNDATION
        )

    else:

        camera = cv2.VideoCapture(
            CAMERA_INDEX
        )

    return camera


def recognize_food_with_camera_and_tflite(
    interpreter,
    input_details,
    output_details,
    labels,
    input_width,
    input_height
):

    print("\n[PC] 📷 正在打开摄像头...")

    camera = open_camera()

    if not camera.isOpened():

        print(
            "[PC] ❌ 摄像头打开失败。"
        )

        print(
            "[PC] 请检查 macOS 摄像头权限。"
        )

        camera.release()

        return ""

    print("\n[PC] 摄像头已打开。")
    print("[PC] 按 C 拍照识别。")
    print("[PC] 按 Q 退出摄像头并手动输入。")

    try:

        while True:

            ret, frame = camera.read()

            if not ret:
                print("[PC] ⚠️ 摄像头读取失败。")
                continue

            cv2.imshow(
                "Gall Companion - Food Recognition",
                frame
            )

            key = cv2.waitKey(1) & 0xFF

            # Quit camera
            if key == ord("q"):

                print(
                    "[PC] 退出摄像头，转入手动输入。"
                )

                return ""

            # Capture image
            if key == ord("c"):

                TM_DIR.mkdir(
                    parents=True,
                    exist_ok=True
                )

                cv2.imwrite(
                    str(CAPTURE_PATH),
                    frame
                )

                print(
                    f"[PC] 📸 图片已保存：{CAPTURE_PATH}"
                )

                # Prediction
                label, confidence = tflite_predict(
                    interpreter,
                    input_details,
                    output_details,
                    labels,
                    frame,
                    input_width,
                    input_height
                )

                print(
                    f"\n[PC] 🤖 识别结果：{label}"
                )

                print(
                    f"[PC] 置信度：{confidence:.4f}"
                )

                # Confidence check
                if confidence < CONFIDENCE_THRESHOLD:

                    print(
                        "[PC] ⚠️ 置信度不足，转入手动输入。"
                    )

                    return ""

                # User confirmation
                answer = input(
                    f"[PC] 确认使用 '{label}' 吗？(Y/N): "
                ).strip().lower()

                if answer == "y":

                    food_name = TM_LABEL_TO_DBNAME.get(
                        label,
                        label
                    )

                    print(
                        f"[PC] ✅ 已确认食物：{food_name}"
                    )

                    return food_name

                print(
                    "[PC] 用户未确认识别结果，转入手动输入。"
                )

                return ""

    finally:

        camera.release()

        cv2.destroyAllWindows()


# ============================================================
# 8. Manual Food Input
# ============================================================

def manual_input_food_dbname():

    print("\n========== 手动输入模式 ==========")

    print(
        "[PC] 请输入 OpenNutrition 数据库中的完整食品名称。"
    )

    print(
        "[PC] 例如：White Rice"
    )

    print(
        "[PC] 注意：这里输入的是食物名称，"
        "不是重量指令 W:120。"
    )

    print(
        "[PC] 输入 Q 可取消本次输入。"
    )

    print("==================================")

    while True:

        food = input(
            "\n[PC] Food name: "
        ).strip()

        if food.upper() == "Q":
            return ""

        if not food:
            print("[PC] ⚠️ 食物名称不能为空。")
            continue

        if re.match(
            r"^W:\s*-?\d+(\.\d+)?$",
            food,
            re.IGNORECASE
        ):

            print(
                "[PC] ⚠️ 这是模拟重量指令，"
                "不是食品名称。"
            )

            print(
                "[PC] 请在串口等待提示时输入 W:120。"
            )

            continue

        return food


# ============================================================
# 9. Flask Nutrition API
# ============================================================

def fetch_nutrition(food_name, weight_g):

    try:

        response = requests.get(
            NUTRITION_API,
            params={
                "food": food_name,
                "weight": weight_g
            },
            timeout=10
        )

    except requests.RequestException as e:

        print(
            "[PC] ❌ 请求 Flask 营养库失败：",
            e
        )

        return None

    if response.status_code != 200:

        print(
            f"[PC] ❌ Flask 返回状态码："
            f"{response.status_code}"
        )

        try:

            print(
                json.dumps(
                    response.json(),
                    ensure_ascii=False,
                    indent=2
                )
            )

        except ValueError:

            print(
                "[PC] Flask 响应：",
                response.text[:500]
            )

        return None

    try:

        result = response.json()

    except ValueError:

        print(
            "[PC] ❌ Flask 返回的不是有效 JSON。"
        )

        return None

    if not result.get("ok"):

        print(
            "[PC] ❌ Flask 返回 ok=false：",
            result
        )

        return None

    return result.get("data")


# ============================================================
# 10. Risk Classification
# ============================================================

def classify_risk(nutrition):

    saturated_fat = float(
        nutrition.get("saturated_fats_g", 0) or 0
    )

    cholesterol = float(
        nutrition.get("cholesterol_mg", 0) or 0
    )

    if saturated_fat >= SAT_FAT_HIGH_G:

        return "HIGH"

    if cholesterol >= CHOLESTEROL_MED_MG:

        return "MEDIUM"

    return "LOW"


# ============================================================
# 11. Print Nutrition Information
# ============================================================

def print_nutrition(
    nutrition,
    current_food_dbname
):

    print("\n========== NUTRITION INFORMATION ==========")

    print(
        "Food:",
        nutrition.get("food", current_food_dbname)
    )

    fields = [
        ("Weight", "weight_g", "g"),
        ("Calories", "calories_kcal", "kcal"),
        ("Total Fat", "total_fat_g", "g"),
        ("Saturated Fat", "saturated_fats_g", "g"),
        ("Cholesterol", "cholesterol_mg", "mg"),
        ("Protein", "protein_g", "g"),
        ("Carbohydrates", "carbohydrates_g", "g"),
        ("Dietary Fiber", "dietary_fiber_g", "g"),
    ]

    for label, key, unit in fields:

        value = float(
            nutrition.get(key, 0) or 0
        )

        print(
            f"{label}: {value:.1f} {unit}"
        )

    print("===========================================\n")


# ============================================================
# 12. Push Status to Flask
# ============================================================

def push_status_to_flask(payload):

    try:

        response = requests.post(
            PUSH_API,
            json=payload,
            timeout=3
        )

        if response.status_code != 200:

            print(
                "[PC] ⚠️ Flask push failed:",
                response.status_code,
                response.text[:200]
            )

    except requests.RequestException as e:

        print(
            "[PC] ⚠️ Flask push exception:",
            e
        )


# ============================================================
# 13. Main State Machine
# ============================================================

def main():

    # --------------------------------------------------------
    # A. Load model
    # --------------------------------------------------------

    print(
        "\n[PC] 正在加载 Teachable Machine 模型..."
    )

    (
        interpreter,
        input_details,
        output_details,
        labels,
        input_width,
        input_height
    ) = tflite_load()

    print(
        "[PC] ✅ 模型加载成功。"
    )

    print(
        "[PC] 模型标签：",
        labels
    )

    # --------------------------------------------------------
    # B. Connect serial
    # --------------------------------------------------------

    ser = connect_serial()

    if ser is None:
        return

    print(
        "\n[PC] 请确认 NutritionWeb/app.py 已经启动。"
    )

    print(
        "[PC] Flask API：",
        NUTRITION_API
    )

    print(
        "\n[PC] 等待 Arduino 发送重量数据...\n"
    )

    current_food_dbname = None

    last_print_weight = None

    previous_state = None

    # --------------------------------------------------------
    # C. Main loop
    # --------------------------------------------------------

    try:

        while True:

            # Read serial
            try:

                raw_line = ser.readline()

                line = raw_line.decode(
                    "utf-8",
                    errors="ignore"
                ).strip()

            except Exception as e:

                print(
                    "[PC] ⚠️ 串口读取失败：",
                    e
                )

                continue

            # No data
            if not line:

                if SERIAL_MODE == "simulation":
                    break

                continue

            # Only process W:xxx
            if not line.startswith("W:"):

                print(
                    "[PC] 忽略非重量消息：",
                    line
                )

                continue

            # Parse weight
            try:

                weight_g = float(
                    line[2:].strip()
                )

                if weight_g < 0:
                    raise ValueError(
                        "Weight cannot be negative."
                    )

            except ValueError:

                print(
                    "[PC] ⚠️ 无效重量数据：",
                    line
                )

                continue

            # ------------------------------------------------
            # D. Detect EMPTY / HAS_WEIGHT
            # ------------------------------------------------

            if weight_g <= EMPTY_WEIGHT_G:

                current_state = "EMPTY"

            else:

                current_state = "HAS_WEIGHT"

            if current_state != previous_state:

                if current_state == "EMPTY":

                    print(
                        "\n[PC] 🍽️ 台面为空，等待放置食物..."
                    )

                else:

                    print(
                        f"\n[PC] ⚖️ 检测到重量：{weight_g:.1f} g"
                    )

                previous_state = current_state

            # ------------------------------------------------
            # E. Food removed
            # ------------------------------------------------

            if weight_g <= EMPTY_WEIGHT_G:

                if current_food_dbname is not None:

                    print(
                        "[PC] 检测到食物已移开。"
                    )

                    send_risk_to_arduino(
                        ser,
                        "NONE"
                    )

                    push_status_to_flask({
                        "food": None,
                        "weight": 0,
                        "risk": "NONE"
                    })

                    current_food_dbname = None

                last_print_weight = weight_g

                continue

            # ------------------------------------------------
            # F. Already recognized
            # ------------------------------------------------

            if current_food_dbname is not None:

                if (
                    last_print_weight is None
                    or abs(
                        weight_g - last_print_weight
                    ) >= WEIGHT_CHANGE_EPS
                ):

                    print(
                        f"[PC] 当前食物：{current_food_dbname}"
                        f" | 重量：{weight_g:.1f} g"
                    )

                    last_print_weight = weight_g

                continue

            # ------------------------------------------------
            # G. First detection: camera recognition
            # ------------------------------------------------

            food_name = recognize_food_with_camera_and_tflite(
                interpreter,
                input_details,
                output_details,
                labels,
                input_width,
                input_height
            )

            # Manual fallback
            if not food_name:

                food_name = manual_input_food_dbname()

            # Cancelled
            if not food_name:

                print(
                    "[PC] ⚠️ 未选择食物，本次不计算营养。"
                )

                send_risk_to_arduino(
                    ser,
                    "NONE"
                )

                last_print_weight = weight_g

                continue

            # ------------------------------------------------
            # H. Fetch nutrition
            # ------------------------------------------------

            print(
                f"\n[PC] 正在查询营养数据：{food_name}"
            )

            nutrition = fetch_nutrition(
                food_name,
                weight_g
            )

            if nutrition is None:

                print(
                    "[PC] ❌ 获取营养信息失败，本次不点灯。"
                )

                send_risk_to_arduino(
                    ser,
                    "NONE"
                )

                current_food_dbname = None

                last_print_weight = weight_g

                continue

            # ------------------------------------------------
            # I. Print nutrition
            # ------------------------------------------------

            current_food_dbname = food_name

            print_nutrition(
                nutrition,
                current_food_dbname
            )

            # ------------------------------------------------
            # J. Classify risk
            # ------------------------------------------------

            risk = classify_risk(
                nutrition
            )

            print(
                f"[PC] ✅ 风险等级：{risk}"
            )

            # ------------------------------------------------
            # K. Send result to Arduino
            # ------------------------------------------------

            send_risk_to_arduino(
                ser,
                risk
            )

            # Push status to Flask
            push_status_to_flask({
                "food": food_name,
                "weight": weight_g,
                "risk": risk
            })

            last_print_weight = weight_g

            print(
                "\n[PC] 等待食物移开..."
            )

    except KeyboardInterrupt:

        print(
            "\n[PC] 用户主动停止程序。"
        )

    finally:

        try:

            send_risk_to_arduino(
                ser,
                "NONE"
            )

            ser.close()

        except Exception:
            pass

        print(
            "[PC] 程序已退出。"
        )


# ============================================================
# 14. Entry Point
# ============================================================

if __name__ == "__main__":

    main()
