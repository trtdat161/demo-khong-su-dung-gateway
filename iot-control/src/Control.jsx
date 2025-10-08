import { useState } from "react";
import "./css/reset.css";
import "./css/Control.css";
import { DisplaySide3 } from "./js/control.js";
import { turnOnLed, turnOffLed, controlServo } from "./js/control.js"; // Import các hàm từ control.js

// servo
import { Ctsv } from "./js/control.js";
// led
import { ctl } from "./js/control.js";
import { delayLed } from "./js/control.js";
// led and servo

function Control() {
  let [number, setNumber] = useState(0); // cho servo
  let [delay, setDelay] = useState(0); // cho delay led
  return (
    <>
      <div className="hello">
        <h1>Test Arduino</h1>
      </div>
      <button type="button" id="displayy" onClick={DisplaySide3}>
        bàn điều khiển
      </button>
      <div className="sidebar hidden">
        <div className="parent-btn">
          <button type="button" className="servo" onClick={Ctsv}>
            điều khiển servo
          </button>
          <button type="button" className="blink" onClick={ctl}>
            đèn nhấp nháy
          </button>
          <button type="button" className="led-and-servo">
            đèn và servo chuyển động
          </button>
        </div>
      </div>
      {/* hiển thị tùy chọn servo*/}
      <div className="menu1 sv">
        <div style={{ fontSize: "20px" }}>điều khiển góc servo</div>
        {/* <input
          type="number"
          className="control-servo"
          onChange={(evt) => thongSoServo(evt, setNumber)} // ghi ngoài react thì react ko hiểu
          placeholder="số góc"
        ></input> */}
        <input
          type="number"
          className="control-servo"
          onChange={(evt) => {
            const value = evt.target.value;
            setNumber(value); // Cập nhật state
            controlServo(value); // Gửi lệnh đến ESP8266
          }}
          placeholder="số góc"
        />
        <br />
        <span style={{ fontSize: "20px" }}>góc hiện tại:</span> {number} độ
      </div>

      {/* hiển thị control led */}
      <div className="menu2 led">
        <div style={{ fontSize: "20px" }}>điều khiển led</div>
        <br />
        delay blink
        <input
          type="number"
          className="delay-led"
          onChange={(evt) => delayLed(evt, setDelay)}
          placeholder="delay led"
        />
        <br />
        delay: <span>{delay}</span>
        <br />
        <br />
        <button className="btn1" onClick={turnOnLed}>
          bật đèn
        </button>
        <button className="btn2" onClick={turnOffLed}>
          tắt đèn
        </button>
        <br />
      </div>
    </>
  );
}
export default Control;

/*import { delayLed, DisplaySide3, Ctsv, thongSoServo, ctl } from "./js/control.js";*/
