
import React from "react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="ogx-footer" id="contact">

      {/* TOP CALL TO ACTION */}

      <div className="ogx-footer-cta">
        <span className="ogx-footer-eyebrow">
          <span className="ogx-footer-dot" />
          Ready to connect?
        </span>

        <h2>
          Bring your organization
          <br />
          together with OGX.
        </h2>

        <a
          href="mailto:hello@ogx.com"
          className="ogx-footer-main-button"
        >
          <span>Get Started</span>
          <span className="ogx-footer-arrow">
            <ArrowRight size={21} />
          </span>
        </a>
      </div>

      {/* BOTTOM GLASS PANELS */}

      <div className="ogx-footer-panels">

        {/* LEFT PANEL */}

        <div className="ogx-footer-brand-panel">
          <a href="#top" className="ogx-footer-logo">
            OGX<span>.</span>
          </a>

          <p>
            One organization.
            <br />
            Many ways to connect.
          </p>

          <span className="ogx-footer-copyright">
            © {new Date().getFullYear()} OGX. All rights reserved.
          </span>
        </div>

        {/* RIGHT PANEL */}

        <div className="ogx-footer-navigation">

          <div className="ogx-footer-link-column">
            <span className="ogx-footer-link-heading">
              EXPLORE
            </span>

            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQs</a>
          </div>

          <div className="ogx-footer-link-column">
            <span className="ogx-footer-link-heading">
              ORGANIZATION
            </span>

            <a href="#features">Workspace</a>
            <a href="#features">Email boxes</a>
            <a href="#features">Shared storage</a>
            <a href="mailto:hello@ogx.com">Contact</a>
          </div>

          {/* BOTTOM RIGHT */}

          <div className="ogx-footer-bottom">

            <a
              href="mailto:hello@ogx.com"
              className="ogx-footer-social"
              aria-label="Email OGX"
            >
              <Mail size={17} />
            </a>

            <span className="ogx-footer-bottom-text">
              BUILT FOR ORGANIZATIONS.
            </span>

            <a href="#top" className="ogx-footer-back">
              Back to top <ArrowUpRight size={15} />
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
