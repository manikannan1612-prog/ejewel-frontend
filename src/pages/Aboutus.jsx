import React from "react";

function Aboutus() {
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "50px auto",
        padding: "30px",
        lineHeight: "1.8",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#ffffff", 
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)", 
        color: "#000000" 
      }}
    >
      
      <h2
        style={{
          color: "#d4af37", 
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "2.5rem",
          fontWeight: "700",
          letterSpacing: "1px"
        }}
      >
        About Us
      </h2>

      
      <p style={{ fontSize: "1.05rem", marginBottom: "20px" }}>
        At <strong>Aurelith Crafity</strong>, jewelry is not just crafted — it is{" "}
        <span style={{ color: "#d4af37", fontWeight: "600" }}>carefully created with meaning</span>.
      </p>

      <p style={{ marginBottom: "20px" }}>
        Our journey began over <strong>35 years ago</strong> in <strong>Madurai</strong>, where our family built a legacy of traditional gold jewelry with a focus on purity, artistry, and trust. Today, that legacy has evolved into <strong>Aurelith Crafity</strong> — a modern jewelry startup blending heritage craftsmanship with innovative design.
      </p>

      <p style={{ marginBottom: "20px" }}>
        The name <strong>Aurelith</strong> represents the timeless purity of gold, while <strong>Crafity</strong> reflects the creativity, precision, and skill behind every design. Together, they define our philosophy:{" "}
        <span style={{ color: "#d4af37", fontWeight: "600" }}>true luxury lies in the perfect balance of purity, craftsmanship, and artistry</span>.
      </p>

      <p style={{ marginBottom: "20px" }}>
        Honoring our heritage and embracing contemporary elegance, we design jewelry that celebrates life’s most precious moments — from everyday grace to once-in-a-lifetime milestones. Each piece is thoughtfully designed, precisely crafted, and finished with an uncompromising attention to detail.
      </p>

      <p style={{ marginBottom: "20px" }}>
        With decades of expertise, we work closely with skilled artisans from our family tradition, using responsibly sourced materials and advanced techniques to ensure jewelry that is personal, graceful, and enduring. Every curve, sparkle, and finish carries our long-standing promise of quality, authenticity, and trust.
      </p>

      <p style={{ marginBottom: "20px" }}>
        At <strong>Aurelith Crafity</strong>, we don’t follow trends — we create jewelry that remains beautiful across generations. <br />
        <span style={{ color: "#d4af37", fontWeight: "600" }}>Because true gold never fades.</span>
        <br />
        <span style={{ color: "#d4af37", fontWeight: "600" }}>And true craftsmanship, perfected over time, never goes out of style.</span>
      </p>

      
      <div
        style={{
          backgroundColor: "#000000", 
          color: "#ffffff", 
          borderLeft: "6px solid #d4af37", 
          padding: "20px",
          borderRadius: "8px",
          marginTop: "40px",
          fontSize: "1.05rem"
        }}
      >
        <h3 style={{ color: "#d4af37", marginBottom: "15px" }}>Founder’s Message</h3>

        <p style={{ marginBottom: "15px" }}>
          "Our roots are in the heart of Madurai, where traditional jewelry has been our family’s craft for generations. At <strong>Aurelith Crafity</strong>, every piece is handcrafted with care, honoring the rich heritage of South Indian artistry.
        </p>

        <p style={{ marginBottom: "10px" }}>
          We pride ourselves on creating beautiful jewelry with the <strong>lowest wastage in the market</strong>, combining efficiency with the skill of our artisan family. Every design reflects our commitment to purity, elegance, and sustainability, ensuring that our customers receive jewelry that is timeless, meaningful, and responsibly crafted."
        </p>

        <p style={{ fontStyle: "italic", textAlign: "right", marginTop: "10px" }}>
          — Manikannan [Founder], Aurelith Crafity
        </p>

      </div>
    </div>
  );
}

export default Aboutus;