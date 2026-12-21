
import React, { useState } from "react";
import { Plus, Minus, CircleHelp } from "lucide-react";
import "./FAQ.css";

const faqItems = [
  {
    question: "What does OGX actually do?",
    answer:
      "OGX brings your organization, members, individual email boxes and shared storage together in one connected space.",
  },
  {
    question: "How much storage does an organization get?",
    answer:
      "The OGX Free plan includes 500 GB of shared storage for the organization.",
  },
  {
    question: "Does every member get an individual email box?",
    answer:
      "Yes. OGX is designed to provide individual email boxes for members within the organization's connected workspace.",
  },
  {
    question: "How much storage is reserved per email box?",
    answer:
      "A minimum allocation of 100 MB is reserved per email box.",
  },
  {
    question: "What plans does OGX offer?",
    answer:
      "OGX has a Free plan with 500 GB shared organizational storage. A Professional plan is proposed at ₹500 per month.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="ogx-faq" id="faq">
      <div className="ogx-faq-heading">
        <span className="ogx-faq-label">
          <CircleHelp size={12} />
          FAQ
        </span>

        <h2>Questions? We've Got Answers</h2>

        <p>
          Everything you need to know about bringing your organization
          together with OGX.
        </p>
      </div>

      <div className="ogx-faq-list">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              className={`ogx-faq-item ${isOpen ? "ogx-faq-open" : ""}`}
              key={item.question}
            >
              <button
                className="ogx-faq-question"
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>

                <span className="ogx-faq-toggle">
                  {isOpen ? (
                    <Minus size={15} />
                  ) : (
                    <Plus size={15} />
                  )}
                </span>
              </button>

              <div
                className="ogx-faq-answer"
                aria-hidden={!isOpen}
              >
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FAQ;
