#include <WiFi.h>
#include <WebServer.h>
#include <ESP32Servo.h>
const char* ssid = "";
const char* password = "";

WebServer server(80);

Servo myServo;
const int servoPin = 13;  // Chân nối servo

void setup() {
  Serial.begin(115200);

  myServo.attach(servoPin);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println();
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

// thay servo = cảm biến hay bóng đèn gì đó, này đag demo động cơ servo
  server.on("/servo", []() {
    if (server.hasArg("angle")) {
      int angle = server.arg("angle").toInt();
      angle = constrain(angle, 0, 180);
      myServo.write(angle);
      server.send(200, "text/plain", "Servo đã xoay đến " + String(angle) + "°");
    } else {
      server.send(400, "text/plain", "Thiếu tham số angle");
    }
  });

  server.begin();
}

void loop() {
  server.handleClient();
}
