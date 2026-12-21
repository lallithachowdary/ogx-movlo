
import React from "react";
import { ArrowRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="ogx-navbar">
      <a href="#" className="ogx-nav-logo">
        <span className="ogx-logo-mark">◆</span>
        <span>ogx</span>
      </a>

      <nav className="ogx-nav-links">
        <a href="#features">Features</a>
        <a href="#organization-showcase">Product</a>
        <a href="#how-it-works">How it works</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>

      <a href="#pricing" className="ogx-nav-cta">
        <span>Get Started</span>
        <span className="ogx-nav-arrow">
          <ArrowRight size={15} />
        </span>
      </a>
    </header>
  );
}

export default Navbar;
