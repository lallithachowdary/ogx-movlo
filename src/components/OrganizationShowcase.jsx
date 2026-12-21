
import React, { useState, useEffect } from "react";
import {
  Building2,
  Mail,
  HardDrive,
  Users,
  ArrowUpRight,
  Check,
  Folder,
  FileText,
  Image,
} from "lucide-react";
import "./OrganizationShowcase.css";

const showcaseItems = [
  {
    id: "organization",
    title: "Organization",
    description:
      "Bring your people and organizational workspace together in one connected place.",
  },
  {
    id: "email",
    title: "Email boxes",
    description:
      "Give every member an individual email box within your organization.",
  },
  {
    id: "storage",
    title: "Shared storage",
    description:
      "Keep your organization's files and resources together with shared storage.",
  },
];

function OrganizationPreview() {
  return (
    <div className="ogx-showcase-window">
      <div className="ogx-window-top">
        <div className="ogx-window-dots"><i /><i /><i /></div>
        <span>OGX / ORGANIZATION</span>
        <span className="ogx-window-status"><i /> Active</span>
      </div>

      <div className="ogx-org-preview">
        <aside className="ogx-org-sidebar">
          <strong className="ogx-mini-logo">OGX<span>.</span></strong>
          <small>WORKSPACE</small>

          <span className="selected"><Building2 size={13} /> Overview</span>
          <span><Users size={13} /> Members</span>
          <span><Mail size={13} /> Email boxes</span>
          <span><HardDrive size={13} /> Storage</span>

          <div className="ogx-sidebar-profile">
            <div>AD</div>
            <span>Admin account</span>
          </div>
        </aside>

        <div className="ogx-org-main">
          <span className="ogx-preview-label">YOUR ORGANIZATION</span>
          <h3>Everything in one place.</h3>
          <p>Your connected organization workspace.</p>

          <div className="ogx-org-stats">
            <div>
              <Users />
              <strong>Members</strong>
              <b>Team space</b>
            </div>

            <div>
              <Mail />
              <strong>Email boxes</strong>
              <b>Individual spaces</b>
            </div>
          </div>

          <div className="ogx-preview-bottom">
            <span>Organization overview</span>
            <span className="ogx-preview-green">Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailPreview() {
  return (
    <div className="ogx-showcase-window">
      <div className="ogx-window-top">
        <div className="ogx-window-dots"><i /><i /><i /></div>
        <span>OGX / EMAIL BOXES</span>
        <span className="ogx-window-status"><i /> Active</span>
      </div>

      <div className="ogx-email-preview">
        <div className="ogx-email-preview-head">
          <div>
            <span className="ogx-preview-label">MEMBER EMAIL SPACE</span>
            <h3>Individual inboxes.</h3>
            <p>Each member has their own space.</p>
          </div>

          <div className="ogx-email-symbol">
            <Mail size={27} />
          </div>
        </div>

        <div className="ogx-email-member">
          <div className="ogx-member-avatar lime">A</div>
          <div>
            <strong>Alex Morgan</strong>
            <small>alex@organization.com</small>
          </div>
          <span>Active</span>
        </div>

        <div className="ogx-email-member">
          <div className="ogx-member-avatar purple">S</div>
          <div>
            <strong>Sam Wilson</strong>
            <small>sam@organization.com</small>
          </div>
          <span>Active</span>
        </div>

        <div className="ogx-email-member">
          <div className="ogx-member-avatar orange">J</div>
          <div>
            <strong>Jamie Lee</strong>
            <small>jamie@organization.com</small>
          </div>
          <span>Active</span>
        </div>
      </div>
    </div>
  );
}

function StoragePreview() {
  return (
    <div className="ogx-showcase-window">
      <div className="ogx-window-top">
        <div className="ogx-window-dots"><i /><i /><i /></div>
        <span>OGX / SHARED STORAGE</span>
        <span className="ogx-window-status"><i /> Available</span>
      </div>

      <div className="ogx-storage-preview">
        <div className="ogx-storage-preview-head">
          <div>
            <span className="ogx-preview-label">ORGANIZATION STORAGE</span>
            <h3>Room to grow.</h3>
            <p>Shared resources for your organization.</p>
          </div>

          <HardDrive size={34} className="ogx-storage-big-icon" />
        </div>

        <div className="ogx-storage-total">
          <strong>500 GB</strong>
          <span>Shared organization storage</span>
        </div>

        <div className="ogx-storage-bar">
          <span />
        </div>

        <div className="ogx-storage-files">
          <div><Folder /><span>Team folders</span><b>Shared</b></div>
          <div><FileText /><span>Documents</span><b>Organized</b></div>
          <div><Image /><span>Media resources</span><b>Shared</b></div>
        </div>

        <div className="ogx-storage-note">
          <Check size={14} />
          100 MB minimum per email box
        </div>
      </div>
    </div>
  );
}

function OrganizationShowcase() {
  const [active, setActive] = useState("organization");

  // Automatically switch between the three sections.
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((current) => {
        const currentIndex = showcaseItems.findIndex(
          (item) => item.id === current
        );

        const nextIndex = (currentIndex + 1) % showcaseItems.length;

        return showcaseItems[nextIndex].id;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const activeItem = showcaseItems.find((item) => item.id === active);

  const Preview =
    active === "organization"
      ? OrganizationPreview
      : active === "email"
        ? EmailPreview
        : StoragePreview;

  return (
    <section
      className={`ogx-showcase ogx-showcase-${active}`}
      id="organization-showcase"
    >
      <div className="ogx-showcase-glow" />

      <div className="ogx-showcase-heading">
        <span>DESIGNED FOR ORGANIZATIONS</span>

        <h2>Organize communication with ease.</h2>

        <p>
          From your organization to individual email boxes and shared storage,
          everything stays connected.
        </p>
      </div>

      <div className="ogx-showcase-layout">
        <div className="ogx-showcase-options">
          {showcaseItems.map((item, index) => {
            const isActive = active === item.id;

            const Icon = [Building2, Mail, HardDrive][index];

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                className={`ogx-showcase-option ${
                  isActive ? "active" : ""
                }`}
                onClick={() => setActive(item.id)}
              >
                <span className="ogx-option-title">
                  <Icon size={18} />
                  {item.title}
                </span>

                {isActive && (
                  <div className="ogx-option-details">
                    <p>{item.description}</p>

                    <span className="ogx-option-explore">
                      Explore OGX
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="ogx-showcase-visual" key={active}>
          <Preview />
        </div>
      </div>
    </section>
  );
}

export default OrganizationShowcase;
