import { FaRobot, FaUserCircle } from "react-icons/fa";
import { motion } from "framer-motion";

function Message({ sender, text, time }) {
  const isUser = sender === "user";

  return (
    <motion.div
      className={`d-flex mb-4 ${isUser ? "justify-content-end" : "justify-content-start"}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {!isUser && (
        <div className="me-2 avatar bot-avatar">
          <FaRobot />
        </div>
      )}

      <div
        className={`message-box ${
          isUser ? "user-message" : "bot-message"
        }`}
      >
        <div>{text}</div>

        <small className="message-time">
          {time}
        </small>
      </div>

      {isUser && (
        <div className="ms-2 avatar user-avatar">
          <FaUserCircle />
        </div>
      )}
    </motion.div>
  );
}

export default Message;