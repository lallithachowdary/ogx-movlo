
import React, { useEffect, useState } from "react";
import "./Hero.css";

const features = [
  {
    number: "01",
    title: "Communication",
    description: "Keep every conversation connected.",
  },
  {
    number: "02",
    title: "Organization",
    description: "Bring your people into one workspace.",
  },
  {
    number: "03",
    title: "Shared Storage",
    description: "Keep organizational files together.",
  },
];

function CommunicationPreview() {
  return (
    <div className="ogx-preview-screen ogx-communication-screen">
      <aside className="ogx-project-sidebar">
        <div className="ogx-preview-logo">● OGX</div>
        <p className="ogx-sidebar-heading">COMMUNICATION</p>
        <div className="ogx-project-active">✉ Inbox</div>
        <div className="ogx-project-link">↗ Sent messages</div>
        <div className="ogx-project-link">▤ Drafts</div>
        <div className="ogx-project-link">♧ Organization</div>
        <div className="ogx-project-link">◷ Archived</div>
        <div className="ogx-sidebar-bottom-label">YOUR WORKSPACE</div>
      </aside>

      <div className="ogx-message-area">
        <div className="ogx-message-top">
          <div>
            <span className="ogx-screen-eyebrow">COMMUNICATION SPACE</span>
            <h2>Messages & Conversations</h2>
          </div>
          <span className="ogx-preview-pill">All conversations</span>
        </div>

        <div className="ogx-message-list">
          <div className="ogx-message-item">
            <div className="ogx-person-avatar avatar-lime">A</div>
            <div className="ogx-message-copy">
              <strong>Organization updates</strong>
              <p>Keep everyone informed and connected.</p>
            </div>
            <span className="ogx-message-time">09:42 AM</span>
          </div>

          <div className="ogx-message-item">
            <div className="ogx-person-avatar avatar-purple">T</div>
            <div className="ogx-message-copy">
              <strong>Team communication</strong>
              <p>Conversations together in one place.</p>
            </div>
            <span className="ogx-message-time">Yesterday</span>
          </div>

          <div className="ogx-message-item">
            <div className="ogx-person-avatar avatar-orange">M</div>
            <div className="ogx-message-copy">
              <strong>Shared workspace</strong>
              <p>Stay connected with your organization.</p>
            </div>
            <span className="ogx-message-time">Monday</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrganizationPreview() {
  return (
    <div className="ogx-preview-screen ogx-organization-screen">
      <aside className="ogx-project-sidebar">
        <div className="ogx-preview-logo">● OGX</div>
        <p className="ogx-sidebar-heading">WORKSPACE</p>
        <div className="ogx-project-active">▦ Overview</div>
        <div className="ogx-project-link">♧ People & Teams</div>
        <div className="ogx-project-link">✉ Communication</div>
        <div className="ogx-project-link">▧ Shared Storage</div>
        <div className="ogx-project-link">⚙ Settings</div>
        <div className="ogx-sidebar-bottom-label">ORGANIZATION SPACE</div>
      </aside>

      <div className="ogx-team-area">
        <div className="ogx-team-heading">
          <span className="ogx-screen-eyebrow">ORGANIZATION SPACE</span>
          <h2>People & Teams</h2>
          <p>Bring everyone together in one connected workspace.</p>
        </div>

        <div className="ogx-team-action">
          <span>YOUR ORGANIZATION</span>
          <button type="button">+ Add member</button>
        </div>

        <div className="ogx-team-grid">
          <div className="ogx-team-card">
            <div className="ogx-team-avatars">
              <span className="avatar-lime">A</span>
              <span className="avatar-purple">J</span>
              <span className="avatar-orange">M</span>
            </div>
            <strong>Your people</strong>
            <small>One connected organization</small>
          </div>

          <div className="ogx-team-card">
            <div className="ogx-team-card-icon">♧</div>
            <strong>Organization space</strong>
            <small>Everyone together</small>
          </div>

          <div className="ogx-team-card">
            <div className="ogx-team-card-icon">✉</div>
            <strong>Communication</strong>
            <small>Stay connected</small>
          </div>

          <div className="ogx-team-card">
            <div className="ogx-team-card-icon">▧</div>
            <strong>Shared resources</strong>
            <small>Work in one place</small>
          </div>
        </div>
      </div>
    </div>
  );
}

function StoragePreview() {
  return (
    <div className="ogx-preview-screen ogx-storage-screen">
      <aside className="ogx-project-sidebar">
        <div className="ogx-preview-logo">● OGX</div>
        <p className="ogx-sidebar-heading">STORAGE</p>
        <div className="ogx-project-active">▧ All files</div>
        <div className="ogx-project-link">▤ Documents</div>
        <div className="ogx-project-link">▧ Shared files</div>
        <div className="ogx-project-link">◷ Recent</div>
        <div className="ogx-project-link">☆ Favourites</div>
        <div className="ogx-sidebar-bottom-label">ORGANIZATION SPACE</div>
      </aside>

      <div className="ogx-storage-area">
        <div className="ogx-storage-heading">
          <div>
            <span className="ogx-screen-eyebrow">ORGANIZATION STORAGE</span>
            <h2>All your files, together.</h2>
          </div>
          <span className="ogx-preview-pill">Shared storage</span>
        </div>

        <div className="ogx-storage-summary">
          <div className="ogx-storage-summary-copy">
            <span>Organization storage</span>
            <strong>500 GB</strong>
            <small>Shared storage on Free</small>
          </div>
          <div className="ogx-storage-symbol">▧</div>
        </div>

        <div className="ogx-file-list">
          <div className="ogx-file-row">
            <span className="ogx-file-icon purple-file">▤</span>
            <div>
              <strong>Organization documents</strong>
              <small>Shared documents</small>
            </div>
            <span>Documents</span>
          </div>

          <div className="ogx-file-row">
            <span className="ogx-file-icon lime-file">▧</span>
            <div>
              <strong>Team resources</strong>
              <small>Organizational files</small>
            </div>
            <span>Shared</span>
          </div>

          <div className="ogx-file-row">
            <span className="ogx-file-icon orange-file">▤</span>
            <div>
              <strong>Email allocation</strong>
              <small>Minimum 100 MB per email box</small>
            </div>
            <span>Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [activeFeature, setActiveFeature] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature((current) => (current + 1) % features.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="ogx-hero">
      {/* Original mountain background */}
      <div className="ogx-hero-background" />

      {/* Animated painted brushstroke overlay */}
      <svg
        className="ogx-flow-lines"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ogx-line-gradient"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#a9caff" />
            <stop offset="45%" stopColor="#e8a5d1" />
            <stop offset="100%" stopColor="#ffbd91" />
          </linearGradient>
        </defs>

        <g className="ogx-brush-group ogx-brush-one">
          <path d="M-100 220 C250 100 390 350 720 220 S1200 100 1700 250" />
          <path d="M-100 280 C250 160 420 400 750 280 S1250 170 1700 310" />
          <path d="M-100 350 C280 230 480 450 800 340 S1300 250 1700 370" />
        </g>

        <g className="ogx-brush-group ogx-brush-two">
          <path d="M-100 480 C250 350 450 600 780 470 S1250 350 1700 510" />
          <path d="M-100 550 C300 420 500 670 850 530 S1300 430 1700 590" />
          <path d="M-100 620 C280 500 530 730 850 610 S1300 510 1700 660" />
        </g>

        <g className="ogx-brush-group ogx-brush-three">
          <path d="M-100 700 C250 580 450 820 800 690 S1250 600 1700 740" />
          <path d="M-100 780 C300 650 500 880 850 760 S1300 660 1700 810" />
        </g>
      </svg>

      <div className="ogx-hero-intro">
        <div className="ogx-hero-eyebrow">
          THE ORGANIZATION COMMUNICATION SPACE
        </div>

        <h1>
          Everything Connected.
          <br />
          Everyone Together.
        </h1>

        <a href="#pricing" className="ogx-hero-cta">
          <span>Explore OGX</span>
          <span className="ogx-hero-cta-icon">↗</span>
        </a>
      </div>

      <div className="ogx-feature-tabs">
        {features.map((feature, index) => (
          <button
            key={feature.number}
            type="button"
            className={`ogx-feature-tab ${
              activeFeature === index ? "active" : ""
            }`}
            onClick={() => setActiveFeature(index)}
            aria-pressed={activeFeature === index}
          >
            <span className="ogx-tab-heading">
              <span className="ogx-tab-number">{feature.number}</span>
              <span className="ogx-tab-title">{feature.title}</span>
            </span>

            <span className="ogx-tab-description">
              {feature.description}
            </span>

            <span className="ogx-tab-progress">
              <span
                key={`${activeFeature}-${index}`}
                className={activeFeature === index ? "running" : ""}
              />
            </span>
          </button>
        ))}
      </div>

      <div className="ogx-preview-frame">
        <div className="ogx-preview-transition" key={activeFeature}>
          {activeFeature === 0 && <CommunicationPreview />}
          {activeFeature === 1 && <OrganizationPreview />}
          {activeFeature === 2 && <StoragePreview />}
        </div>
      </div>
    </section>
  );
}

export default Hero;
