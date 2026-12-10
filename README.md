import os
import pypandoc

base = "/mnt/data"
os.makedirs(base, exist_ok=True)

obsidian_text = r"""# Gall Companion｜Mac 启动与关闭指南

> 项目路径：`~/Projects/Gall-Companion/`  
> 当前运行方式：Simulation Mode（模拟 Arduino）  
> 环境：Apple Silicon Mac、Python 3.11、项目虚拟环境 `.venv`

## 一、启动前说明

Gall Companion 目前的核心软件流程已在 Mac 上完成模拟模式测试：

- OpenNutrition SQLite 食品数据库
- MCP Server
- TensorFlow Lite 食物识别
- Mac 摄像头拍照
- Flask 营养查询与计算 API
- PC 端模拟串口与风险等级判断

**真实 Arduino 硬件通信尚未测试**，因为目前没有连接硬件。没有 Arduino 时，请继续使用 `simulation` 模式。

## 二、一键启动（推荐）

项目根目录中如果已经创建 `start_gall_companion.command`，可以直接在 Finder 中双击它。

当前启动脚本会分别打开 Flask 后端和 PC 端模拟程序，并尝试在浏览器中打开：

- 食品搜索页面：<http://127.0.0.1:5000/>
- Dashboard：<http://127.0.0.1:5000/dashboard>

如果双击后没有打开 Dashboard，请确认启动脚本末尾包含：

```bash
sleep 3
open "http://127.0.0.1:5000/"
open "http://127.0.0.1:5000/dashboard"
```

首次使用或 Mac 不允许执行脚本时，在终端运行一次：

```bash
chmod +x ~/Projects/Gall-Companion/start_gall_companion.command
```

启动后会出现两个终端窗口。请保持它们运行，不要直接关闭。

## 三、手动启动（备用方式）

如果一键启动脚本无法使用，可以手动打开两个独立的终端窗口。

### 终端 A：启动 Flask 后端

```bash
cd ~/Projects/Gall-Companion
.venv/bin/python NutritionWeb/app.py
```

看到类似以下信息，说明 Flask 已启动：

```text
Running on http://127.0.0.1:5000
```

**保持这个终端窗口打开**，不要按 `Control + C`，否则 Flask 会停止。

### 终端 B：启动 PC 端程序

```bash
cd ~/Projects/Gall-Companion
export NUTRITION_SERIAL_MODE="simulation"
.venv/bin/python NutritionWebClient/pc_side_full.py
```

程序启动后，会等待模拟 Arduino 发送重量数据。

## 四、使用模拟模式测试

在出现下面的提示时：

```text
[模拟 Arduino] >
```

输入示例：

```text
W:120
```

然后根据程序提示使用摄像头拍照、确认识别结果，或手动输入食物名称。

注意：

- `W:120` 只在 `[模拟 Arduino] >` 提示处输入。
- 摄像头窗口按 `C` 拍照，按 `Q` 退出摄像头并进入手动输入。
- 手动输入食物名称时，输入食品名称，不要输入 `W:120`。

## 五、网页地址

Flask 启动后，可以在浏览器打开：

- [Nutrition Dashboard](http://127.0.0.1:5000/dashboard)
- [食品搜索页面](http://127.0.0.1:5000/)

目前这两个页面通过不同 URL 访问。统一导航和页面结构仍在后续整合中。

Dashboard 用于查看最近一次营养查询或 PC 端推送的状态。

## 六、正确关闭 Gall Companion

### 1. 停止 PC 端程序

切换到运行 `pc_side_full.py` 的终端，按：

```text
Control + C
```

等待终端重新出现命令提示符。

### 2. 停止 Flask 后端

切换到运行 `NutritionWeb/app.py` 的终端，按：

```text
Control + C
```

等待终端重新出现命令提示符。

### 3. 关闭终端窗口

确认两个程序都停止后，就可以关闭所有终端窗口。

**不要只关闭终端窗口来代替停止程序；先按 `Control + C`，再关闭窗口。**

## 七、下次快速启动清单

- [ ] 双击 `start_gall_companion.command`。
- [ ] 确认 Flask 和 PC 端程序分别在终端窗口中运行。
- [ ] 浏览器打开 Dashboard 和食品搜索页面。
- [ ] 测试结束后，分别在两个终端按 `Control + C`。
- [ ] 确认两个程序停止，再关闭终端窗口。

## 八、常见问题

### 找不到之前的终端窗口

不需要找回旧窗口。重新打开 Terminal，按手动启动命令启动即可。

### Dashboard 打不开

先确认 Flask 后端仍在运行，并且终端显示：

```text
Running on http://127.0.0.1:5000
```

也可以手动在浏览器输入：

<http://127.0.0.1:5000/dashboard>

### 一键启动后只打开食品搜索页面

检查 `start_gall_companion.command` 末尾是否同时包含：

```bash
open "http://127.0.0.1:5000/"
open "http://127.0.0.1:5000/dashboard"
```

保存修改后，再双击实际使用的启动脚本。

### 提示端口 5000 已被占用

可能有另一个 Flask 实例仍在运行。先找到正在运行 Flask 的终端并按 `Control + C`，再重新启动。不要直接删除项目文件或虚拟环境。

### 终端提示找不到文件或目录

先执行：

```bash
cd ~/Projects/Gall-Companion
```

确认项目目录存在后，再执行启动命令。

## 九、当前迁移状态

| 模块 | 状态 |
|---|---|
| OpenNutrition 数据库与查询 | 已验证 |
| MCP Server | 已验证 |
| Python 环境与依赖 | 已验证 |
| TFLite 模型与摄像头 | 已验证 |
| Flask 营养 API | 已验证 |
| PC 端模拟串口流程 | 已验证 |
| 风险等级判断 | 已验证 |
| 一键启动脚本 | 已配置，需以本机实际脚本为准 |
| 统一网站导航 | 待整合 |
| 真实 Arduino 硬件通信 | 待硬件到位后测试 |

> 当前日常使用请保持 `NUTRITION_SERIAL_MODE="simulation"`。真实 Arduino 到位后，再配置硬件串口并进行联调。
"""

readme_text = r"""# Gall Companion

Gall Companion is a food recognition and nutrition calculation project. This document describes the current macOS setup, startup workflow, and tested components.

## Current macOS setup

- Platform: Apple Silicon Mac
- Python: 3.11
- Virtual environment: `.venv`
- Backend: Flask (`NutritionWeb/app.py`)
- Food database: OpenNutrition SQLite database
- Food recognition: TensorFlow Lite
- Serial mode currently tested: simulation

> The core software flow has been tested in simulation mode. Real Arduino hardware communication has not yet been tested because the hardware is not currently connected.

## Project structure

```text
Gall-Companion/
├── .venv/
├── start_gall_companion.command
├── NutritionWeb/
│   └── app.py
├── NutritionWebClient/
│   ├── pc_side_full.py
│   └── tm_food/
│       ├── model.tflite
│       └── labels.txt
├── Nutrition_Arduino/
└── OpenNutrition/
    └── mcp-opennutrition-master/
        └── mcp-opennutrition-main/
            └── data_local/
                └── opennutrition_foods.db
```

## Requirements

The project environment and required Python packages have already been installed and tested in `.venv`.

Do not recreate the virtual environment or reinstall dependencies unless a specific error requires it.

## Run on macOS

### Option 1: One-click launcher (recommended)

Double-click this file in Finder:

```text
start_gall_companion.command
```

The launcher is intended to:

1. Open the Flask backend in a Terminal window.
2. Open the PC client in simulation mode in another Terminal window.
3. Open the food search page in your browser.
4. Open the Dashboard in another browser tab.

If macOS has not granted execution permission, run this once in Terminal:

```bash
chmod +x ~/Projects/Gall-Companion/start_gall_companion.command
```

The launcher should contain both browser commands:

```bash
open "http://127.0.0.1:5000/"
open "http://127.0.0.1:5000/dashboard"
```

Keep both Terminal windows open while using the application.

### Option 2: Manual startup

Open two separate Terminal windows. Both commands assume the project is located at:

```text
~/Projects/Gall-Companion
```

#### 1. Start the Flask backend

In Terminal A:

```bash
cd ~/Projects/Gall-Companion
.venv/bin/python NutritionWeb/app.py
```

The backend should display:

```text
Running on http://127.0.0.1:5000
```

Leave this terminal running.

#### 2. Start the PC client

In Terminal B:

```bash
cd ~/Projects/Gall-Companion
export NUTRITION_SERIAL_MODE="simulation"
.venv/bin/python NutritionWebClient/pc_side_full.py
```

The client should enter its simulated Arduino input loop.

## Simulate a food scan

At the prompt:

```text
[模拟 Arduino] >
```

Enter a weight command, for example:

```text
W:120
```

Follow the prompts to capture an image, confirm the predicted food, or enter a food name manually.

Input notes:

- Enter `W:120` only at the simulated Arduino prompt.
- In the camera window, press `C` to capture an image.
- Press `Q` to leave the camera and proceed to manual food entry.
- At the manual food prompt, enter a food name, not a weight command.

## Web pages

With Flask running:

- Dashboard: <http://127.0.0.1:5000/dashboard>
- Food search: <http://127.0.0.1:5000/>

These pages currently use separate routes within the same Flask application. A unified navigation and redesigned page structure are planned as a subsequent UI/UX improvement; they should not be considered completed yet.

## Stop the application safely

1. In the PC client Terminal window, press `Control + C`.
2. In the Flask Terminal window, press `Control + C`.
3. Wait until both terminals return to the shell prompt.
4. You can then close the Terminal windows.

Stopping the programs does not delete the virtual environment, database, model files, or project data.

## Database location

The Flask application resolves the database path relative to the project directory:

```text
OpenNutrition/mcp-opennutrition-master/mcp-opennutrition-main/data_local/opennutrition_foods.db
```

If the project folder is moved, keep the relative folder structure intact or update the path logic in `NutritionWeb/app.py`.

## What is MCP?

MCP stands for Model Context Protocol. In this project, the OpenNutrition MCP server exposes database operations as tools that a compatible AI client can call.

The tested tools are:

- `search-food-by-name`
- `get-food-by-id`
- `get-foods`
- `get-food-by-ean13`

The website currently accesses the SQLite database through the Flask application. The MCP server is a separate interface for AI clients; it is not required for the Flask website to run.

## Migration and testing status

| Component | Status |
|---|---|
| OpenNutrition database build and query | Tested |
| MCP server and tools | Tested |
| Python environment and dependencies | Tested |
| TensorFlow Lite model loading and inference | Tested |
| macOS camera capture | Tested |
| Flask nutrition API | Tested |
| PC client in simulation mode | Tested |
| Nutrition calculation | Tested |
| Risk-level command in simulation mode | Tested |
| One-click launcher | Configured; verify against the local script |
| Unified website navigation | Planned |
| Real Arduino serial communication | Pending hardware |

## Important notes

- Use `NUTRITION_SERIAL_MODE="simulation"` until the Arduino hardware is available.
- Do not delete `.venv`, the SQLite database, or `NutritionWebClient/tm_food/model.tflite`.
- The Flask backend and PC client must run in separate Terminal windows.
- Do not run `npm audit fix` as part of routine setup; dependency changes are not needed for the current tested workflow.
"""

obsidian_path = os.path.join(base, "Gall-Companion-Mac-启动与关闭指南.md")
readme_path = os.path.join(base, "README.md")

pypandoc.convert_text(obsidian_text, "md", format="md", outputfile=obsidian_path, extra_args=["--standalone"])
pypandoc.convert_text(readme_text, "md", format="md", outputfile=readme_path, extra_args=["--standalone"])

print("已创建文件：")
for path in (obsidian_path, readme_path):
    print(f"{path}  ({os.path.getsize(path):,} bytes)")
