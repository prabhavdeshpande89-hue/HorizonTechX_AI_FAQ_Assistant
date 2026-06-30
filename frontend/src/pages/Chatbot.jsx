import { useState } from "react";
import { FaRobot, FaCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import ChatBox from "../components/ChatBox";

const quickQuestions = [
  "How do I submit my task?",
  "Will I get certificate?",
  "Technologies covered?",
  "How many tasks should I complete?",
  "Where do I upload my project?"
];

function Chatbot() {

  const [selectedQuestion, setSelectedQuestion] = useState("");

  return (

    <div className="container-fluid chat-page">

      <div className="row">

        {/* Sidebar */}

        <motion.div
          className="col-lg-3 sidebar p-4"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >

          <div className="text-center mb-4">

            <div className="sidebar-avatar mb-3">
              🤖
            </div>

            <h2 className="fw-bold">
              AI FAQ
            </h2>

            <small className="text-info">
              Horizon TechX Assistant
            </small>

          </div>

          <hr className="border-secondary" />

          <h6 className="fw-bold mt-4">
            ⚡ Quick Questions
          </h6>

          {quickQuestions.map((question, index) => (

            <motion.button
              key={index}
              whileHover={{
                scale: 1.03,
                x: 5
              }}
              whileTap={{
                scale: 0.97
              }}
              className="btn btn-outline-light w-100 mb-3 text-start"
              onClick={() => setSelectedQuestion(question)}
            >
              {question}
            </motion.button>

          ))}

          <hr className="border-secondary mt-4" />

          <h6 className="fw-bold">
            Recent
          </h6>

          <div className="small text-light opacity-75">

            <p>💬 Certificate</p>

            <p>💬 Submission</p>

            <p>💬 Technologies</p>

          </div>

        </motion.div>

        {/* Chat Area */}

        <motion.div
          className="col-lg-9 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >

          <div className="chat-window">

            {/* Header */}

            <div className="chat-header">

              <div className="d-flex align-items-center">

                <div className="chat-avatar">
                  <FaRobot />
                </div>

                <div className="ms-3">

                  <h5 className="mb-0">
                    AI FAQ Assistant
                  </h5>

                  <small className="text-success">

                    <FaCircle
                      size={8}
                      className="me-1"
                    />

                    Online

                  </small>

                </div>

              </div>

            </div>

            {/* Chat */}

            <ChatBox selectedQuestion={selectedQuestion} />

          </div>

        </motion.div>

      </div>

    </div>

  );

}

export default Chatbot;