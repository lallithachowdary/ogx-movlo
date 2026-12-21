
import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrandScrolling from "./components/BrandScrolling";
import Features from "./components/Features";
import FeatureStatement from "./components/FeatureStatement";
import Highlights from "./components/Highlights";
import Integration from "./components/Integration";
import OrganizationShowcase from "./components/OrganizationShowcase";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import HighlightsCarousel from "./components/HighlightsCarousel";
import FAQ from "./components/FAQ";
import LatestUpdates from "./components/LatestUpdates";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <main className="ogx-app">
      <Navbar />

      <Hero />

      <BrandScrolling />

      <Features />

      <FeatureStatement />

      <Highlights />

      <Integration />

      <OrganizationShowcase />

      <HowItWorks />

      <Pricing />

      <HighlightsCarousel/>

      <FAQ />

      <LatestUpdates />

      <Footer />
    </main>
  );
}

export default App;
