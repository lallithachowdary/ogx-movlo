
import React from "react";
import { motion } from "motion/react";
import {
  Building2,
  Mail,
  HardDrive,
  Users,
} from "lucide-react";
import "./FeatureStatement.css";

function FeatureStatement() {
  return (
    <section className="ogx-feature-statement-section">
      <motion.div
        className="ogx-feature-statement-inner"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="ogx-statement-label">
          THE OGX EXPERIENCE
        </span>

        <h2>
          Everything connected.
          <br />
          <span className="ogx-statement-pill">
            <Building2 /> Organization
          </span>
          <span className="ogx-statement-pill">
            <Mail /> Email
          </span>
          <span className="ogx-statement-pill">
            <HardDrive /> Storage
          </span>
          <br />
          One space for your
          <span className="ogx-statement-pill ogx-statement-highlight">
            <Users /> People
          </span>
          .
        </h2>
      </motion.div>
    </section>
  );
}

export default FeatureStatement;
