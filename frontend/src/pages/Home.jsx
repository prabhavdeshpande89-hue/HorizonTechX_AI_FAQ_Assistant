import { Link } from "react-router-dom";
import {
  FaRobot,
  FaComments,
  FaBolt,
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaRobot size={55} className="text-primary mb-3" />,
    title: "AI Powered",
    desc: "Intelligent semantic search using NLP and Machine Learning.",
  },
  {
    icon: <FaComments size={55} className="text-success mb-3" />,
    title: "Interactive Chat",
    desc: "Ask questions naturally and receive instant answers.",
  },
  {
    icon: <FaBolt size={55} className="text-warning mb-3" />,
    title: "Lightning Fast",
    desc: "Get responses within milliseconds using smart matching.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">

        <div className="particles">
            <span className="particle p1"></span>
            <span className="particle p2"></span>
            <span className="particle p3"></span>
            <span className="particle p4"></span>
            <span className="particle p5"></span>
            <span className="particle p6"></span>
            <span className="particle p7"></span>
        </div>

        <div className="container">

          <div className="row align-items-center">

            {/* Left */}

            <motion.div
              className="col-lg-6"
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >

              <motion.span
                className="badge bg-info text-dark px-3 py-2"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                🤖 AI Powered FAQ Assistant
              </motion.span>

              <motion.h1
                className="display-3 fw-bold mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Ask Anything.
                <br />
                Get Instant Answers.
              </motion.h1>

              <motion.p
                className="lead mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                AI FAQ Assistant helps users instantly find accurate
                answers using Artificial Intelligence, NLP and Machine
                Learning.
              </motion.p>

              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.8,
                  type: "spring",
                  stiffness: 120,
                }}
              >
                <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Link
                        to="/chat"
                        className="btn btn-info btn-lg mt-3 px-4 py-3"
                    >
                      Start Chatting
                      <FaArrowRight className="ms-2"/>
                    </Link>
                </motion.div>
            </motion.div>
        </motion.div>

            {/* Right */}

            <motion.div
              className="col-lg-6 text-center position-relative"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >

              <div className="hero-glow"></div>

              <motion.img
                src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
                alt="AI"
                className="hero-img"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
              />

            </motion.div>

          </div>

        </div>

      </section>

      {/* Wave */}

      <div className="wave">
        <svg viewBox="0 0 1440 320">
          <path
            fill="#f4f7fb"
            d="M0,96L80,122.7C160,149,320,203,480,218.7C640,235,800,213,960,186.7C1120,160,1280,128,1360,112L1440,96L1440,320L0,320Z"
          />
        </svg>
      </div>

      {/* Features */}

      <section className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose AI FAQ?</h2>
          <p className="text-muted">Fast • Smart • Reliable</p>
        </div>

        <div className="row g-4">

          {features.map((feature, index) => (

            <div className="col-md-4" key={index}>

              <motion.div
                className="feature-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{
                  scale: 1.05,
                  y: -12,
                }}
              >

                {feature.icon}

                <h4>{feature.title}</h4>

                <p>{feature.desc}</p>

              </motion.div>

            </div>

          ))}

        </div>

      </section>

      {/* Stats */}

      <section className="stats">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-4">
              <h2>1000+</h2>
              <p>Questions Answered</p>
            </div>

            <div className="col-md-4">
              <h2>95%</h2>
              <p>Accuracy</p>
            </div>

            <div className="col-md-4">
              <h2>24/7</h2>
              <p>Availability</p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Home;