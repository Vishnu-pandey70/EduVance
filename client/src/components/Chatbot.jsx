import React, { useState, useEffect } from "react";
import axios from "axios";
import ChatbotIcon from "../assets/chatbot-icon.png";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi there! Ask me anything related to your studies." },
  ]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);

  
  const resetChatbot = () => {
    setMessages([
      { sender: "bot", text: "Hi there! Ask me anything related to your studies." },
    ]);
    setUserInput("");
  };

  // Handle login status change
  const checkLoginStatus = () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      resetChatbot();  // Reset chatbot if no token (user logged out)
    }
  };

  // Check login status on component mount and on token change
  useEffect(() => {
    checkLoginStatus();
  }, []); // Only run once on mount

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const userMessage = { sender: "user", text: userInput };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        prompt: userInput,
      });
      const botMessage = {
        sender: "bot",
        text: res.data.reply,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Oops! Something went wrong." },
      ]);
    } finally {
      setUserInput("");
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken"); // Remove token on logout
    resetChatbot(); // Reset chatbot state
  };

  return (
    <div>
      {/* Chat Icon */}
      <button
        className="btn btn-primary rounded-circle"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          zIndex: 1000,
        }}
        onClick={() => {
          setIsOpen(!isOpen);
          if (isOpen) resetChatbot(); // Reset chatbot on close
        }}
      >
        <img
          src={ChatbotIcon}
          alt="Chatbot Icon"
          style={{
            width: "50px",
            height: "50px",
            paddingRight: "12px",
            paddingBottom: "6px",
          }}
        />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="card shadow-lg"
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            width: "400px",
            maxHeight: "550px",
            zIndex: 1000,
          }}
        >
          <div className="card-header bg-primary text-white text-center">
            <h5 className="m-0">EduVance AI Assistant</h5>
          </div>

          <div
            className="card-body p-3"
            style={{ height: "400px", overflowY: "auto" }}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`d-flex ${
                  msg.sender === "bot"
                    ? "justify-content-start"
                    : "justify-content-end"
                } mb-3`}
              >
                <div
                  className={`p-3 rounded ${
                    msg.sender === "bot"
                      ? "bg-light text-dark"
                      : "bg-primary text-white"
                  }`}
                  style={{ maxWidth: "75%" }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-muted small">Typing...</div>
            )}
          </div>

          <div className="card-footer d-flex align-items-center p-2">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Ask a question..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
            />
            <button className="btn btn-primary" onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      )}

      {/* Logout Button */}
      <button onClick={handleLogout} className="btn btn-danger">
        Logout
      </button>
    </div>
  );
};

export default Chatbot;
