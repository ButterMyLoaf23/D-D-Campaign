import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [log, setLog] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add player's message
    setLog((prev) => [...prev, { role: "player", text: input }]);

    try {
      const res = await axios.post("http://localhost:5000/api/ai", {
        playerInput: input,
      });

      const dmResponse = res.data.dmResponse;

      // Add DM's response
      setLog((prev) => [...prev, { role: "dm", text: dmResponse }]);
    } catch (err) {
      console.error("Error talking to backend:", err);
      setLog((prev) => [
        ...prev,
        { role: "dm", text: "⚠️ Failed to reach the DM. Is the backend running?" },
      ]);
    }

    setInput("");
  };

  return (
    <div className="app">
      <h1>AI D&D Campaign</h1>
      <div className="chat-log">
        {log.map((entry, idx) => (
          <p key={idx} className={entry.role}>
            <strong>{entry.role === "dm" ? "DM: " : "You: "}</strong>
            {entry.text}
          </p>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          placeholder="What do you do?"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
