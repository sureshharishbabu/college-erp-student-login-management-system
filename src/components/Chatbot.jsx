import { useState } from "react";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = () => {
    const msg = message.toLowerCase();

    if (msg.includes("attendance")) {
      setReply("Your attendance is 92%.");
    } else if (msg.includes("exam")) {
      setReply("Exam details will be announced soon.");
    } else {
      setReply("I couldn't understand your question.");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>CampusGPT Assistant</h2>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask a question..."
      />

      <button onClick={handleSend}>Send</button>

      <p>{reply}</p>
    </div>
  );
}

export default Chatbot;