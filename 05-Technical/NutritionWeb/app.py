
import sqlite3
import json
from pathlib import Path

from flask import (
    Flask,
    request,
    render_template_string,
    jsonify
)


# ============================================================
# 1. Configuration
# ============================================================

BASE_DIR = Path(__file__).resolve().parent.parent

DB_PATH = (
    BASE_DIR
    / "OpenNutrition"
    / "mcp-opennutrition-master"
    / "mcp-opennutrition-main"
    / "data_local"
    / "opennutrition_foods.db"
)

app = Flask(__name__)

latest_result = {}


# ============================================================
# 2. Database Helpers
# ============================================================

def get_db_connection():

    if not DB_PATH.exists():
        raise FileNotFoundError(
            f"Nutrition database not found: {DB_PATH}"
        )

    conn = sqlite3.connect(
        str(DB_PATH),
        timeout=10
    )

    return conn


def parse_nutrition_json(value):

    if not value:
        return {}

    try:
        data = json.loads(value)

        if isinstance(data, dict):
            return data

        return {}

    except (json.JSONDecodeError, TypeError):
        return {}


def get_nutrition_per_100g(food_name: str):

    food_name = food_name.strip()

    if not food_name:
        return None

    conn = get_db_connection()

    try:

        cur = conn.cursor()

        cur.execute(
            """
            SELECT nutrition_100g
            FROM foods
            WHERE TRIM(name) = TRIM(?)
            COLLATE NOCASE
            LIMIT 1;
            """,
            (food_name,)
        )

        row = cur.fetchone()

    finally:
        conn.close()

    if row is None:
        return None

    return parse_nutrition_json(row[0])


def search_foods(keyword, limit=20):

    keyword = keyword.strip()

    if not keyword:
        return []

    conn = get_db_connection()

    try:

        cur = conn.cursor()

        cur.execute(
            """
            SELECT name, description, nutrition_100g
            FROM foods
            WHERE name LIKE ? OR description LIKE ?
            LIMIT ?;
            """,
            (
                f"%{keyword}%",
                f"%{keyword}%",
                limit
            )
        )

        rows = cur.fetchall()

    finally:
        conn.close()

    results = []

    for name, desc, nutrition_json in rows:

        nutrition = parse_nutrition_json(
            nutrition_json
        )

        item = {
            "name": name,

            "description": (
                desc[:100] + "…"
                if desc and len(desc) > 100
                else (desc or "")
            ),

            "calories": nutrition.get("calories"),
            "total_fat": nutrition.get("total_fat"),
            "saturated_fats": nutrition.get("saturated_fats"),
            "cholesterol": nutrition.get("cholesterol"),
            "protein": nutrition.get("protein"),
            "carbohydrates": nutrition.get("carbohydrates"),
            "dietary_fiber": nutrition.get("dietary_fiber"),
        }

        results.append(item)

    return results


# ============================================================
# 3. Main Search Page
# ============================================================

HTML_TEMPLATE = """

<!doctype html>

<html lang="zh-CN">

<head>

    <meta charset="utf-8">

    <title>食物营养查询 - 本地 OpenNutrition</title>

    <style>

        body {
            font-family: -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
            margin: 30px;
        }

        h1 {
            font-size: 24px;
        }

        form {
            margin-bottom: 20px;
        }

        input[type=text] {
            width: 320px;
            padding: 6px;
        }

        button {
            padding: 6px 12px;
        }

        table {
            border-collapse: collapse;
            width: 100%;
            margin-top: 10px;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 6px;
            font-size: 14px;
        }

        th {
            background: #f5f5f5;
        }

        .desc {
            color: #666;
            font-size: 12px;
        }

        .hint {
            color: #555;
            font-size: 13px;
            margin-top: 6px;
        }

    </style>

</head>

<body>

    <h1>食物营养查询（本地 OpenNutrition）</h1>

    <form method="get" action="/">

        <input
            type="text"
            name="q"
            placeholder="输入食物名称，如 White Rice / Baguette / egg / apple"
            value="{{ query|e }}"
        >

        <button type="submit">搜索</button>

    </form>

    <div class="hint">

        你也可以打开
        <strong>/dashboard</strong>
        查看最近一次营养计算结果。

    </div>

    {% if query and not results %}

        <p>
            没有找到和
            "<strong>{{ query|e }}</strong>"
            匹配的食物。
        </p>

    {% endif %}

    {% if results %}

        <p>
            找到 {{ results|length }} 条结果
        </p>

        <table>

            <tr>

                <th>食物名称</th>
                <th>简要说明</th>
                <th>每 100g 热量 (kcal)</th>
                <th>总脂肪 (g)</th>
                <th>饱和脂肪 (g)</th>
                <th>胆固醇 (mg)</th>
                <th>蛋白质 (g)</th>
                <th>碳水 (g)</th>
                <th>膳食纤维 (g)</th>

            </tr>

            {% for item in results %}

            <tr>

                <td>{{ item.name }}</td>

                <td class="desc">
                    {{ item.description }}
                </td>

                <td>{{ item.calories or "-" }}</td>
                <td>{{ item.total_fat or "-" }}</td>
                <td>{{ item.saturated_fats or "-" }}</td>
                <td>{{ item.cholesterol or "-" }}</td>
                <td>{{ item.protein or "-" }}</td>
                <td>{{ item.carbohydrates or "-" }}</td>
                <td>{{ item.dietary_fiber or "-" }}</td>

            </tr>

            {% endfor %}

        </table>

    {% endif %}

</body>

</html>

"""


# ============================================================
# 4. Dashboard
# ============================================================

DASHBOARD_HTML = """

<!doctype html>

<html lang="en">

<head>

    <meta charset="utf-8">

    <title>Nutrition Dashboard</title>

    <style>

        body {
            font-family: -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
            margin: 30px;
            background: #fff;
        }

        h2 {
            margin-bottom: 6px;
        }

        .sub {
            color: #666;
            font-size: 13px;
            margin-bottom: 18px;
        }

        .card {
            border: 1px solid #e5e5e5;
            border-radius: 12px;
            padding: 16px;
            max-width: 680px;
        }

        .row {
            display: flex;
            justify-content: space-between;
            padding: 6px 0;
            border-bottom: 1px dashed #eee;
        }

        .row:last-child {
            border-bottom: none;
        }

        .k {
            color: #666;
        }

        .v {
            font-weight: 600;
        }

        pre {
            background: #fafafa;
            border: 1px solid #eee;
            padding: 10px;
            border-radius: 10px;
            max-width: 680px;
            overflow: auto;
        }

        .muted {
            color: #888;
            font-size: 12px;
            margin-top: 10px;
        }

        button {
            padding: 8px 10px;
            border-radius: 10px;
            border: 1px solid #ddd;
            background: #fff;
            cursor: pointer;
        }

        button:hover {
            background: #f7f7f7;
        }

    </style>

</head>

<body>

    <h2>实时营养结果 Dashboard</h2>

    <div class="sub">
        每 1 秒刷新一次：读取 /api/latest
    </div>

    <div class="card" id="card">

        <div class="row">
            <div class="k">状态</div>
            <div class="v" id="status">Waiting...</div>
        </div>

        <div class="row">
            <div class="k">食物</div>
            <div class="v" id="food">-</div>
        </div>

        <div class="row">
            <div class="k">重量 (g)</div>
            <div class="v" id="weight">-</div>
        </div>

        <div class="row">
            <div class="k">能量 (kcal)</div>
            <div class="v" id="calories">-</div>
        </div>

        <div class="row">
            <div class="k">总脂肪 (g)</div>
            <div class="v" id="fat">-</div>
        </div>

        <div class="row">
            <div class="k">饱和脂肪 (g)</div>
            <div class="v" id="satfat">-</div>
        </div>

        <div class="row">
            <div class="k">胆固醇 (mg)</div>
            <div class="v" id="chol">-</div>
        </div>

        <div class="row">
            <div class="k">蛋白质 (g)</div>
            <div class="v" id="protein">-</div>
        </div>

        <div class="row">
            <div class="k">碳水 (g)</div>
            <div class="v" id="carb">-</div>
        </div>

        <div class="row">
            <div class="k">膳食纤维 (g)</div>
            <div class="v" id="fiber">-</div>
        </div>

        <div class="row">
            <div class="k">风险等级</div>
            <div class="v" id="risk">-</div>
        </div>

    </div>

    <div class="muted">
        调试用原始 JSON：
    </div>

    <pre id="raw">Waiting...</pre>

    <div class="muted" style="margin-top:14px;">

        <button onclick="refreshOnce()">
            立即刷新
        </button>

    </div>

<script>

    function fmt(x, digits=1) {

        if (x === undefined || x === null) {
            return "-";
        }

        if (typeof x === "number") {
            return x.toFixed(digits);
        }

        return x;
    }

    async function refreshOnce() {

        try {

            const res = await fetch("/api/latest");

            const data = await res.json();

            if (!data || Object.keys(data).length === 0) {

                document.getElementById("status").innerText = "No data yet";

                document.getElementById("raw").innerText = "{}";

                return;
            }

            document.getElementById("status").innerText = "OK";

            document.getElementById("food").innerText =
                data.food ?? "-";

            document.getElementById("weight").innerText =
                fmt(data.weight_g, 1);

            document.getElementById("calories").innerText =
                fmt(data.calories_kcal, 1);

            document.getElementById("fat").innerText =
                fmt(data.total_fat_g, 1);

            document.getElementById("satfat").innerText =
                fmt(data.saturated_fats_g, 1);

            document.getElementById("chol").innerText =
                fmt(data.cholesterol_mg, 1);

            document.getElementById("protein").innerText =
                fmt(data.protein_g, 1);

            document.getElementById("carb").innerText =
                fmt(data.carbohydrates_g, 1);

            document.getElementById("fiber").innerText =
                fmt(data.dietary_fiber_g, 1);

            document.getElementById("risk").innerText =
                data.risk ?? "-";

            document.getElementById("raw").innerText =
                JSON.stringify(data, null, 2);

        } catch (e) {

            document.getElementById("status").innerText = "Error";

            document.getElementById("raw").innerText =
                String(e);

        }

    }

    setInterval(refreshOnce, 1000);

    refreshOnce();

</script>

</body>

</html>

"""


# ============================================================
# 5. Web Routes
# ============================================================

@app.route("/", methods=["GET"])
def index():

    try:

        q = request.args.get(
            "q",
            ""
        ).strip()

        results = search_foods(q) if q else []

        return render_template_string(
            HTML_TEMPLATE,
            query=q,
            results=results
        )

    except Exception as e:

        app.logger.exception("Food search failed")

        return f"Food search failed: {e}", 500


# ============================================================
# 6. Nutrition API
# ============================================================

@app.route("/api/nutrition", methods=["GET"])
def api_nutrition():

    global latest_result

    food = request.args.get(
        "food",
        ""
    ).strip()

    weight_str = request.args.get(
        "weight",
        "100"
    ).strip()

    if not food:

        return jsonify({
            "ok": False,
            "error": "food is required"
        }), 400

    try:

        weight = float(weight_str)

        if weight < 0:
            raise ValueError

    except ValueError:

        return jsonify({
            "ok": False,
            "error": "invalid weight"
        }), 400

    try:

        base = get_nutrition_per_100g(food)

    except Exception as e:

        app.logger.exception("Database query failed")

        return jsonify({
            "ok": False,
            "error": "database_error",
            "message": str(e)
        }), 500

    if base is None:

        return jsonify({
            "ok": False,
            "error": "unknown food",
            "food": food
        }), 404

    factor = weight / 100.0

    def nutrient(key):

        value = base.get(key, 0)

        try:
            return float(value or 0) * factor

        except (ValueError, TypeError):
            return 0.0

    result = {

        "food": food,

        "weight_g": weight,

        "calories_kcal": nutrient("calories"),

        "total_fat_g": nutrient("total_fat"),

        "saturated_fats_g": nutrient("saturated_fats"),

        "cholesterol_mg": nutrient("cholesterol"),

        "protein_g": nutrient("protein"),

        "carbohydrates_g": nutrient("carbohydrates"),

        "dietary_fiber_g": nutrient("dietary_fiber"),

    }

    latest_result = result.copy()

    return jsonify({
        "ok": True,
        "data": result
    })


# ============================================================
# 7. Push API
# ============================================================

@app.route("/api/push", methods=["POST"])
def api_push():

    global latest_result

    payload = request.get_json(
        silent=True
    ) or {}

    # 食物被移走：清除上一份营养结果
    if payload.get("food") is None:

        latest_result = {
            "food": None,
            "weight_g": 0,
            "risk": "NONE"
        }

        return jsonify({
            "ok": True
        })

    # 兼容 PC 端传来的 weight 字段
    if "weight" in payload and "weight_g" not in payload:

        payload["weight_g"] = payload["weight"]

    # 合并状态，避免覆盖已有营养数据
    latest_result.update(payload)

    return jsonify({
        "ok": True
    })


# ============================================================
# 8. Latest Result API
# ============================================================

@app.route("/api/latest", methods=["GET"])
def api_latest():

    return jsonify(latest_result)


# ============================================================
# 9. Dashboard
# ============================================================

@app.route("/dashboard", methods=["GET"])
def dashboard():

    return DASHBOARD_HTML


# ============================================================
# 10. Entry Point
# ============================================================

if __name__ == "__main__":

    print("\n========== NutritionWeb ==========")

    print("[Flask] Database:", DB_PATH)

    print("[Flask] Database exists:", DB_PATH.exists())

    print("[Flask] Starting server...")

    print("==================================\n")

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
