
import React from "react";
import { ArrowUpRight, Building2, Mail, HardDrive } from "lucide-react";
import "./LatestUpdates.css";

const updates = [
  {
    category: "ORGANIZATION",
    icon: Building2,
    title: "A space for your organization.",
    description:
      "Bring your members together in one connected organizational workspace.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "EMAIL BOXES",
    icon: Mail,
    title: "Communication, made personal.",
    description:
      "Give every member an individual email box within your organization.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "SHARED STORAGE",
    icon: HardDrive,
    title: "More room for everything.",
    description:
      "Keep your organization's documents and resources together with 500 GB shared storage.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
];

function LatestUpdates() {
  return (
    <section className="ogx-latest" id="latest-updates">
      <div className="ogx-latest-heading">
        <span className="ogx-latest-tag">
          <span className="ogx-latest-dot" />
          DISCOVER OGX
        </span>

        <h2>What's new with OGX?</h2>

        <p>
          Explore a more connected way to organize people, communication
          and shared resources.
        </p>
      </div>

      <div className="ogx-latest-grid">
        {updates.map((item, index) => {
          const Icon = item.icon;

          return (
            <article className="ogx-latest-card" key={item.category}>
              <div className="ogx-latest-image">
                <img src={item.image} alt={item.title} />

                <div className="ogx-latest-image-overlay" />

                <span className="ogx-latest-image-icon">
                  <Icon size={20} />
                </span>

                <span className="ogx-latest-image-number">
                  0{index + 1}
                </span>
              </div>

              <div className="ogx-latest-card-content">
                <span className="ogx-latest-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <a href="#organization-showcase">
                  Explore OGX
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default LatestUpdates;
