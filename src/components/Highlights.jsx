import React from "react";
import { ArrowUpRight, Building2, Mail, Users, Cloud, HardDrive } from "lucide-react";
import "./Highlights.css";

const cards = [
  {
    label: "ORGANIZATION",
    title: <>One <span>connected</span> space.</>,
    description: "Bring your organization and its communication together in one place.",
    image: "/images/organization-visual.png",
    className: "ogx-card-organization",
    icon: Building2,
  },
  {
    label: "EMAIL BOXES",
    title: <>A space for every <span>member.</span></>,
    description: "Individual email boxes for your organization's people.",
    image: "/images/email-visual.png",
    className: "ogx-card-email",
    icon: Mail,
  },
  {
    label: "OGX WORKSPACE",
    title: <>Your organization. Your communication. One connected experience.</>,
    description: "Keep your people and organizational communication connected.",
    image: "/images/workspace-visual.png",
    className: "ogx-card-workspace",
    icon: Users,
  },
  {
    label: "SHARED STORAGE",
    title: <>Room for <span>everything</span> your organization needs.</>,
    description: "Keep shared files and resources organized together.",
    image: "/images/storage-visual.png",
    className: "ogx-card-storage",
    icon: Cloud,
  },
  {
    label: "BUILT FOR TEAMS",
    title: <>Everyone has their <span>own space.</span></>,
    description: "Individual email boxes within one organization.",
    image: "/images/team-visual.png",
    className: "ogx-card-team",
    icon: Users,
  },
  {
    label: "ORGANIZATION STORAGE",
    title: <><span className="ogx-card-number">500 GB</span><br/><span>shared storage.</span></>,
    description: "Shared storage for your organization on the Free plan.",
    image: "/images/capacity-visual.png",
    className: "ogx-card-capacity",
    icon: HardDrive,
  },
];

function Highlights() {
  return (
    <section className="ogx-highlights" id="highlights">
      <div className="ogx-highlights-heading">
        <span>THE OGX EXPERIENCE</span>
        <h2>What's New?</h2>
        <p>One organization. More ways to stay connected.</p>
      </div>

      <div className="ogx-highlights-grid">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <article
              className={`ogx-highlight-card ${card.className}`}
              key={card.label}
              style={{ "--card-image": `url("${card.image}")` }}
            >
              <div className="ogx-card-top">
                <div className="ogx-card-label">
                  <Icon size={16} />
                  <span>{card.label}</span>
                </div>
              </div>

              <div className="ogx-card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>

              <a
                href="#contact"
                className="ogx-card-arrow"
                aria-label={`Learn more about ${card.label.toLowerCase()}`}
              >
                <ArrowUpRight size={19} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Highlights;