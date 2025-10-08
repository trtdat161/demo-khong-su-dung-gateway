// import { useState } from "react"; use chỉ hỗ trợ trong file react
/* với react ta nên dùng arrow function có tham số evt.target */

// display side3
let dem = 0;
export const DisplaySide3 = (evt) => {
  // nhớ là button ko có value (KHÔNG CHẤM VALUE)
  let remove = evt.target;
  dem++;
  // khi ấn vào side3 xử lý tiếp
  if (dem > 0) {
    remove.innerHTML = "đóng console"; // chữ chuyển thành đóng
    let console = document.querySelector(".sidebar"); // tới thẻ có class này
    console.classList.remove("hidden"); // xóa hiển thị đi đê lộ bàn điều khiển
  }
};
// 1. control servo
export const Ctsv = () => {
  let servo = document.querySelector(".menu1");
  servo.classList.remove("sv");
};
export function thongSoServo(evt, setNumber) {
  // truyền tham số 1 cái là sự kiện 1 cái là set-cập nhật value
  let numberrGoc = Number(evt.target.value); // ép kiểu vì html là string
  setNumber(numberrGoc); // đây là cách gọi useState cho reactt và file js riêng
  console.log(numberrGoc);
  if (numberrGoc < 0 || numberrGoc > 90) {
    alert("số góc vượt quá giới hạn");
    return;
  }
}
// Điều khiển Servo
export const controlServo = async (angle) => {
  const ESP_IP = "http://192.168.1.98"; // Thay bằng địa chỉ IP ESP8266
  try {
    await fetch(`${ESP_IP}/servo?angle=${angle}`);
  } catch (error) {
    console.error("Lỗi khi gửi dữ liệu servo:", error);
  }
};

// 2. control led
export const ctl = () => {
  let led = document.querySelector(".menu2");
  led.classList.remove("led");
};
export function delayLed(evt, setDelay) {
  let numberDelay = Number(evt.target.value);
  setDelay(numberDelay);
  console.log(numberDelay);
}
// Điều khiển LED
export const turnOnLed = () => {
  // dùng feth luôn trả về promise tức là phản hồi phía server
  fetch("http://192.168.1.98/led/on") //(LUÔN CÓ) .then() đầu tiên,trong đây là để gửi yêu cầu API qua link
    .then((response) => response.text())
    /* then() xử lý kết quả khi fetch thành công nhân. 
    response là biến tùy ý, là object phản hồi từ server
     VÀ HÀM text() ĐỂ ĐỌC NỘI DUNG phản hồi dưới dạng string */
    .then((data) => {
      /* nếu muốn xử lý dữ liệu tiếp theo thì chấm .then() nữa
       ở đây do muốn display ở cửa sổ consloe nên mới chấm then() tiếp */
      console.log(data); // Hiển thị thông tin từ ESP8266
    });
};
/* (NGUYÊN TẮC VÀNG): 
    1. chỉ những hàm trả về promise tức là phản hồi từ server mới .then() tiếp đó được !
    2. PHẢI BIẾT BACK-END HAY PHÍA KIA KIỂU DỮ LIỆU LÀ GÌ THÌ MỚI DÙNG CÁC HÀM NHƯ text() ĐƯỢC !
    3. có thể .then() nhiều lần để xử lý từng bước(CHỈ ĐƠN GIẢN LÀ XỬ LÝ TỪNG BƯỚC).
       muốn then() tiếp để in chữ hoa đều đc */

export const turnOffLed = () => {
  fetch("http://192.168.1.98/led/off")
    .then((response) => response.text())
    .then((data) => {
      console.log(data);
    });
};
