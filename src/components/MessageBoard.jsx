import { useState } from "react";

function MessageBoard() {
    // 1. State สำหรับเก็บรายการข้อความทั้งหมด (เริ่มต้นมี 1 ข้อความ)
  const [messages, setMessages] = useState([
    "Hello all ! This is first message.",
  ]);
    // 2. State สำหรับเก็บข้อความที่กำลังพิมพ์ในช่อง Input
  const [messageText, setMessageText] = useState("");

  function handleSubmit(event) {
    // ป้องกันหน้าเว็บรีเฟรชเมื่อส่งฟอร์ม
    event.preventDefault();

    // ตัดช่องว่างหน้าและหลังข้อความออก
    const newMessage = messageText.trim();

    // ถ้าเป็นค่าว่าง ไม่ต้องทำอะไรต่อ
    if (!newMessage) {
      return;
    }

    // สร้างรายการใหม่โดยต่อข้อความใหม่ท้ายรายการเดิม
    const updatedMessages = messages.concat(newMessage);
    setMessages(updatedMessages);
    setMessageText("");
  }

  function handleDelete(indexToDelete) {
    // เก็บทุกข้อความ ยกเว้นข้อความในตำแหน่งที่ต้องการลบ
    const updatedMessages = messages.filter((message, index) => {
      return index !== indexToDelete;
    });
    setMessages(updatedMessages);
  }

  // ทำงานเมื่อผู้ใช้พิมพ์หรือแก้ไขข้อความในช่อง input
  function handleInputChange(event) {
    // อ่านข้อความปัจจุบันจากช่อง input แล้วบันทึกลง state
    setMessageText(event.target.value);
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form className="message-input-container" onSubmit={handleSubmit}>
        {/* แสดงค่าจาก state และอัปเดต state เมื่อผู้ใช้พิมพ์ */}
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={handleInputChange}
          />
        </label>
        <button className="submit-message-button" type="submit">
          Submit
        </button>
      </form>
      
      {/* แสดงข้อความทุกอันใน messages และสร้างกล่องพร้อมปุ่มลบให้แต่ละข้อความ */}
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button
              className="delete-button"
              type="button"
              onClick={() => handleDelete(index)}
              aria-label="x"
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
