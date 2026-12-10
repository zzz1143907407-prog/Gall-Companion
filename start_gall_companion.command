
#!/bin/zsh

# Gall Companion 一键启动程序

PROJECT_DIR="$HOME/Projects/Gall-Companion"

echo "=================================="
echo "       Gall Companion Launcher"
echo "=================================="

# 检查项目目录
if [ ! -d "$PROJECT_DIR" ]; then
    echo "Error: Project directory not found."
    read "?Press Enter to exit..."
    exit 1
fi

# 启动 Flask 后端
osascript -e 'tell application "Terminal"
    activate
    do script "cd ~/Projects/Gall-Companion && .venv/bin/python NutritionWeb/app.py"
end tell'

# 启动 PC 端模拟程序
osascript -e 'tell application "Terminal"
    activate
    do script "cd ~/Projects/Gall-Companion && export NUTRITION_SERIAL_MODE=simulation && .venv/bin/python NutritionWebClient/pc_side_full.py"
end tell'

# 等待 Flask 启动并打开网站
sleep 3

# 打开食品查询页面
open "http://127.0.0.1:5000/"

# 打开 Dashboard
open "http://127.0.0.1:5000/dashboard"