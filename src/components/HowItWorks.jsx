
import React from "react";
import { motion } from "motion/react";
import {
  Building2,
  Users,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    label: "GET ORGANIZED",
    title: "Create your organization.",
    description:
      "Set up your organization's connected space and bring everything together under one place.",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    alt: "Team collaborating around a table",
    footer: "OGX / STEP 01",
  },
  {
    number: "02",
    label: "BRING YOUR TEAM",
    title: "Connect your people.",
    description:
      "Add your team members and provide each person with their own individual email box.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85",
    alt: "Team members working together",
    footer: "OGX / STEP 02",
  },
  {
    number: "03",
    label: "STAY CONNECTED",
    title: "Communicate seamlessly.",
    description:
      "Keep organizational communication and shared resources connected in one environment.",
    icon: Mail,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    alt: "Modern collaborative workspace",
    footer: "OGX / STEP 03",
  },
];

function HowItWorks() {
  return (
    <section className="ogx-how-section" id="how-it-works">
      <div className="ogx-how-container">

        {/* SECTION HEADING */}
        <motion.div
          className="ogx-how-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="ogx-how-heading-left">
            <span className="ogx-how-eyebrow">
              <i />
              HOW IT WORKS
            </span>

            <h2>
              Simple steps.
              <span> One connected</span>
              <span> space.</span>
            </h2>
          </div>

          <p className="ogx-how-intro">
            Getting your organization connected shouldn't be complicated.
            OGX makes it simple to bring your people, email, and shared
            resources together.
          </p>
        </motion.div>

        {/* STEP CARDS */}
        <div className="ogx-how-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className="ogx-how-card"
                key={step.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                }}
              >
                {/* IMAGE */}
                <div className="ogx-how-image">
                  <img src={step.image} alt={step.alt} />

                  <div className="ogx-how-image-overlay" />

                  <span className="ogx-how-image-number">
                    {step.number}
                  </span>

                  <div className="ogx-how-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                </div>

                {/* CARD CONTENT */}
                <div className="ogx-how-card-content">
                  <span className="ogx-how-card-label">
                    {step.label}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <div className="ogx-how-card-footer">
                    <span>{step.footer}</span>
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
