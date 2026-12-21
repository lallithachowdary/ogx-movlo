
import React from "react";
import { motion } from "motion/react";
import { Check, ArrowUpRight } from "lucide-react";
import "./Pricing.css";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "Free forever",
    description: "Everything your organization needs to get started.",
    features: [
      "500 GB shared organization storage",
      "Individual email boxes",
      "100 MB minimum allocation per email box",
      "One connected organization",
      "Organized communication space",
      "Get started with OGX",
    ],
    featured: false,
    button: "Get Started",
    link: "mailto:hello@ogx.com",
  },
  {
    name: "Professional",
    price: "₹500",
    period: "Proposed / month",
    description: "More possibilities for growing organizations.",
    features: [
      "Professional plan access",
      "Organization-focused workspace",
      "Individual email boxes",
      "Shared organization environment",
      "Room for your organization to grow",
      "Contact us for plan details",
    ],
    featured: true,
    button: "Get Started",
    link: "mailto:hello@ogx.com",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "Contact for pricing",
    description: "Let's discuss what your organization needs.",
    features: [
      "Discuss your organization requirements",
      "Review your storage needs",
      "Discuss email box requirements",
      "Explore a suitable plan",
      "Personalized pricing discussion",
      "Direct contact with our team",
    ],
    featured: false,
    button: "Contact Us",
    link: "mailto:hello@ogx.com",
  },
];

function Pricing() {
  return (
    <section className="ogx-pricing" id="pricing">
      <div className="ogx-pricing-container">

        {/* HEADING */}

        <motion.div
          className="ogx-pricing-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="ogx-pricing-label">
            SIMPLE AND FLEXIBLE
          </span>

          <h2>
            Plans that work
            <br />
            <span>for your organization.</span>
          </h2>

          <p>
            Find a plan that fits your needs. Start for free
            and explore more as your organization grows.
          </p>
        </motion.div>

        {/* PRICING CARDS */}

        <div className="ogx-pricing-grid">
          {plans.map((plan, index) => (
            <motion.article
              key={plan.name}
              className={`ogx-pricing-card ${
                plan.featured ? "ogx-pricing-featured" : ""
              }`}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.15,
              }}
            >

              {/* PLAN NAME */}

              <div className="ogx-pricing-card-header">
                <h3>{plan.name}</h3>

                {plan.featured && (
                  <span className="ogx-pricing-popular">
                    POPULAR
                  </span>
                )}
              </div>

              {/* PRICE */}

              <div className="ogx-pricing-price">
                <strong>{plan.price}</strong>
              </div>

              <span className="ogx-pricing-period">
                {plan.period}
              </span>

              <p className="ogx-pricing-description">
                {plan.description}
              </p>

              {/* FEATURES */}

              <div className="ogx-pricing-divider" />

              <span className="ogx-pricing-includes">
                WHAT'S INCLUDED
              </span>

              <ul className="ogx-pricing-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} strokeWidth={2} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* BUTTON */}

              <a
                href={plan.link}
                className="ogx-pricing-button"
              >
                <span>{plan.button}</span>
                <ArrowUpRight size={18} />
              </a>

            </motion.article>
          ))}
        </div>

        <p className="ogx-pricing-note">
          Professional pricing is proposed at ₹500 per month.
          Final billing details and Enterprise pricing are subject to confirmation.
        </p>

      </div>
    </section>
  );
}

export default Pricing;
