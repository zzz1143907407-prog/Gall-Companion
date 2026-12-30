// ====== 引脚定义 ======
const int sensorPin     = A0;   // 压力传感器 AO
const int greenLedPin   = 9;    // 绿灯，正常：D9 -> LED+ -> 电阻 -> GND
const int yellowLedPin  = 10;   // 黄灯
const int redLedPin     = 11;   // 红灯（你是反接：5V -> LED -> 电阻 -> D11）

// 称重相关：raw 转成一个“伪重量”
const int   noForceThreshold = 60;      // 小于这个就当作 0g
const float maxWeight        = 1500.0;  // 假设最大约 1.5kg

// 串口发送间隔
unsigned long lastSendTime       = 0;
const unsigned long sendInterval = 500;   // 每 500ms 发一次重量

void setup() {
  Serial.begin(9600);

  pinMode(greenLedPin,  OUTPUT);
  pinMode(yellowLedPin, OUTPUT);
  pinMode(redLedPin,    OUTPUT);

  setLeds(false, false, false); // 开始全灭
}

void loop() {
  // 1. 读取压力传感器
  int raw = analogRead(sensorPin);   // 0~1023

  // 2. 把 raw 映射成一个大概的重量（g）
  float weight = 0;
  if (raw > noForceThreshold) {
    float ratio = (raw - noForceThreshold) / (1023.0 - noForceThreshold);
    weight = ratio * maxWeight;
    if (weight < 0) weight = 0;
  }

  // 3. 定期把重量发给电脑：格式 W:123
  unsigned long now = millis();
  if (now - lastSendTime > sendInterval) {
    lastSendTime = now;

    int weightInt = (int)weight;
    Serial.print("W:");
    Serial.println(weightInt);
  }

  // 4. 接收电脑发回来的风险等级：R:HIGH / R:MEDIUM / R:LOW / R:NONE
  if (Serial.available()) {
    String line = Serial.readStringUntil('\n');
    line.trim();

    if (line.startsWith("R:")) {
      String level = line.substring(2);  // 去掉 "R:"
      level.trim();
      level.toUpperCase();
      updateLedsByRisk(level);
    }
  }

  delay(10);
}

// ====== 按风险等级控制灯 ======
void updateLedsByRisk(const String &level) {
  if (level == "HIGH") {
    // 高风险：红灯
    setLeds(false, false, true);
  }
  else if (level == "MEDIUM") {
    // 中风险：黄灯
    setLeds(false, true, false);
  }
  else if (level == "LOW") {
    // 低风险：绿灯
    setLeds(true, false, false);
  }
  else {
    // NONE / UNKNOWN：全灭
    setLeds(false, false, false);
  }
}

// ====== 控制三色灯 ======
// 注意：红灯是反接法：LOW=亮, HIGH=灭
void setLeds(bool greenOn, bool yellowOn, bool redOn) {
  digitalWrite(greenLedPin,  greenOn  ? HIGH : LOW);
  digitalWrite(yellowLedPin, yellowOn ? HIGH : LOW);
  digitalWrite(redLedPin,    redOn    ? LOW  : HIGH);
}
