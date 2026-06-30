import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaTag,
  FaCommentDots,
  FaPaperPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <>
      {/* Hero */}

      <section className="faq-hero">

        <div className="container text-center">

          <motion.h1
            className="display-4 fw-bold"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Contact Us
          </motion.h1>

          <motion.p
            className="lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
          >
            We'd love to hear from you.
          </motion.p>

        </div>

      </section>

      <div className="container py-5">

        <div className="row g-5">

          {/* Left */}

          <div className="col-lg-4">

            <motion.div
              className="contact-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
            >

              <h3 className="fw-bold mb-4">
                Get In Touch
              </h3>

              <p className="text-muted">
                Need help regarding Horizon TechX Internship?
                Feel free to contact us anytime.
              </p>

              <hr />

              <p>
                <FaEnvelope className="text-primary me-3" />
                support@horizontechx.com
              </p>

              <p>
                <FaPhoneAlt className="text-success me-3" />
                +91 98765 43210
              </p>

              <p>
                <FaMapMarkerAlt className="text-danger me-3" />
                Bengaluru, Karnataka
              </p>

              <p>
                <FaClock className="text-warning me-3" />
                Mon - Fri | 9 AM - 6 PM
              </p>

            </motion.div>

          </div>

          {/* Right */}

          <div className="col-lg-8">

            <motion.div
              className="contact-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
            >

              <h3 className="fw-bold mb-4">
                Send Message
              </h3>

              {success && (
                <div className="alert alert-success rounded-4">
                  ✅ Thank you! Your message has been sent.
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="input-group mb-3">

                  <span className="input-group-text">
                    <FaUser />
                  </span>

                  <input
                    className="form-control"
                    placeholder="Full Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group mb-3">

                  <span className="input-group-text">
                    <FaEnvelope />
                  </span>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email Address"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group mb-3">

                  <span className="input-group-text">
                    <FaTag />
                  </span>

                  <input
                    className="form-control"
                    placeholder="Subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group mb-4">

                  <span className="input-group-text align-items-start pt-3">
                    <FaCommentDots />
                  </span>

                  <textarea
                    rows="6"
                    className="form-control"
                    placeholder="Write your message..."
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />

                </div>

                <button className="btn btn-primary btn-lg px-4">

                  <FaPaperPlane className="me-2" />

                  Send Message

                </button>

              </form>

            </motion.div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Contact;