
import React from "react";
import {
  Building2,
  Mail,
  Users,
  Cloud,
  FolderOpen,
  ShieldCheck,
  MessageCircle,
  Database,
} from "lucide-react";
import "./Integration.css";

const connections = [
  { icon: Building2, label: "Organization", side: "left", position: 1 },
  { icon: Mail, label: "Email boxes", side: "left", position: 2 },
  { icon: Users, label: "People", side: "left", position: 3 },
  { icon: FolderOpen, label: "Team files", side: "left", position: 4 },
  { icon: Cloud, label: "Shared storage", side: "right", position: 1 },
  { icon: ShieldCheck, label: "Security", side: "right", position: 2 },
  { icon: MessageCircle, label: "Communication", side: "right", position: 3 },
  { icon: Database, label: "Resources", side: "right", position: 4 },
];

function Integration() {
  return (
    <section className="ogx-integration" id="integration">
      <div className="ogx-integration-heading">
        <span>OGX INTEGRATION</span>
        <h2>What's New?</h2>
        <p>
          Bring every part into one hub and keep your organization
          connected without switching tools.
        </p>
      </div>

      <div className="ogx-network">
        {/* Connection lines */}
        <svg
          className="ogx-network-lines"
          viewBox="0 0 1000 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ogxLineGradient">
              <stop offset="0%" stopColor="#b5ed43" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#b5ed43" stopOpacity="1" />
              <stop offset="100%" stopColor="#b5ed43" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Left connections */}
          <path d="M500 210 C360 210 300 70 110 70" />
          <path d="M500 210 C350 210 300 160 110 160" />
          <path d="M500 210 C350 210 300 260 110 260" />
          <path d="M500 210 C360 210 300 350 110 350" />

          {/* Right connections */}
          <path d="M500 210 C640 210 700 70 890 70" />
          <path d="M500 210 C650 210 700 160 890 160" />
          <path d="M500 210 C650 210 700 260 890 260" />
          <path d="M500 210 C640 210 700 350 890 350" />
        </svg>

        {/* Center OGX logo */}
        <div className="ogx-network-center">
          <div className="ogx-network-glow"></div>
          <div className="ogx-network-logo">
            <span>OGX</span>
            <i>.</i>
          </div>
        </div>

        {/* Surrounding icons */}
        {connections.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className={`ogx-network-node ogx-node-${item.side} ogx-node-${item.position}`}
              key={item.label}
              title={item.label}
            >
              <Icon size={19} strokeWidth={1.7} />
              <span className="ogx-node-tooltip">{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Integration;
