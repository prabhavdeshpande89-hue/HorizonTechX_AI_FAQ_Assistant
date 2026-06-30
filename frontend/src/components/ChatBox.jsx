import { useEffect, useRef, useState } from "react";
import { FaPaperPlane, FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";
import api from "../services/api";
import Message from "./Message";

function ChatBox({ selectedQuestion, setRecentChats }) {

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! Welcome to AI FAQ Assistant.\nHow can I help you today?",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  // Quick Questions
  useEffect(() => {
    if (selectedQuestion) {
      sendMessage(selectedQuestion);
    }
  }, [selectedQuestion]);

  // Auto Scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async (question = null) => {

    const text = question || input;

    if (!text.trim()) return;

    const userMessage = {
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Update Recent Chats
    if (setRecentChats) {
      setRecentChats((prev) => {

        const updated = [
          text,
          ...prev.filter((item) => item !== text),
        ];

        return updated.slice(0, 5);

      });
    }

    setInput("");

    setLoading(true);

    try {

      const res = await api.post("/chat", {
        message: text,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.answer,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);

    } catch {

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "❌ Server Error. Please try again.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);

    }

    setLoading(false);

  };

  const clearChat = () => {

    setMessages([
      {
        sender: "bot",
        text: "👋 Hello! Welcome to AI FAQ Assistant.\nHow can I help you today?",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    if (setRecentChats) {
      setRecentChats([]);
    }

  };

  return (

    <div className="chat-card">

      {/* Clear Button */}

      <div className="d-flex justify-content-end mb-3">

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={clearChat}
        >
          <FaTrash className="me-2" />
          Clear Chat
        </button>

      </div>

      {/* Chat Messages */}

      <div className="chat-body">

        {messages.map((msg, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >

            <Message
              sender={msg.sender}
              text={msg.text}
              time={msg.time}
            />

          </motion.div>

        ))}

        {loading && (

          <div className="typing">

            <span></span>
            <span></span>
            <span></span>

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>

      {/* Input */}

      <div className="input-group mt-3">

        <input
          className="form-control rounded-start-pill"
          placeholder="Ask your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button
          className="btn btn-primary rounded-end-pill px-4"
          onClick={() => sendMessage()}
        >
          <FaPaperPlane />
        </button>

      </div>

    </div>

  );

}

export default ChatBox;