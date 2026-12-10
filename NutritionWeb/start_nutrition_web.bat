@echo off
echo Starting Nutrition Web Server...

REM 切换到你的 Flask 网站目录
cd /d C:\NutritionWeb

REM 启动 Flask 网站
start "" python app.py

REM 等两秒再打开浏览器
timeout /t 2 >nul

REM 打开网页
start http://127.0.0.1:5000

echo Website started successfully!
pause
