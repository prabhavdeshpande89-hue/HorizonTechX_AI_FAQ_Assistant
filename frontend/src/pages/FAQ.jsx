import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaBook,
  FaLaptopCode,
  FaCertificate,
  FaUpload,
  FaQuestionCircle,
} from "react-icons/fa";
import api from "../services/api";

function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/faqs").then((res) => setFaqs(res.data));
  }, []);

  const filtered = faqs.filter((f) =>
    f.Question.toLowerCase().includes(search.toLowerCase())
  );

  const getIcon = (question) => {
    const q = question.toLowerCase();

    if (q.includes("certificate"))
      return <FaCertificate className="text-warning me-2" />;

    if (q.includes("submit"))
      return <FaUpload className="text-success me-2" />;

    if (q.includes("technology"))
      return <FaLaptopCode className="text-primary me-2" />;

    if (q.includes("horizon"))
      return <FaBook className="text-info me-2" />;

    return <FaQuestionCircle className="text-secondary me-2" />;
  };

  return (
    <>
      {/* Hero */}

      <section className="faq-hero">

        <div className="container text-center">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="display-4 fw-bold"
          >
            Frequently Asked Questions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
            className="lead"
          >
            Find answers instantly about the Horizon TechX Internship.
          </motion.p>

        </div>

      </section>

      {/* FAQ */}

      <div className="container py-5">

        <div className="position-relative mb-5">

          <FaSearch
            className="position-absolute text-secondary"
            style={{
              top: "18px",
              left: "18px",
            }}
          />

          <input
            className="form-control search-box ps-5"
            placeholder="Search your question..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {filtered.length === 0 ? (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-5"
          >

            <h2>😕</h2>

            <h4>No FAQs Found</h4>

            <p className="text-muted">
              Try another keyword.
            </p>

          </motion.div>

        ) : (

          <div className="accordion">

            {filtered.map((faq, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                className="accordion-item faq-card mb-3"
              >

                <h2 className="accordion-header">

                  <button
                    className="accordion-button collapsed fw-semibold"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq${index}`}
                  >

                    {getIcon(faq.Question)}

                    {faq.Question}

                  </button>

                </h2>

                <div
                  id={`faq${index}`}
                  className="accordion-collapse collapse"
                >

                  <div className="accordion-body">

                    {faq.Answer}

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </div>
    </>
  );
}

export default FAQ;