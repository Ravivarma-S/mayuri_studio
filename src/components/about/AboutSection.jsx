import AboutPhotoCard from "./AboutPhotoCard";
import { useState } from "react";
import FounderCard from "./FounderCard";
 
export default function AboutSection() {
  const ABOUT_PHOTOS = [
    {
      src: "/wed2.png",
      label: "Wedding", accent: "#2d1b4e", tall: true, offsetTop: 0,
    },
    {
      src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&q=80&auto=format&fit=crop",
      label: "Portrait", accent: "#0f2218", tall: false, offsetTop: 36,
    },
    {
      src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&q=80&auto=format&fit=crop",
      label: "Engagement", accent: "#0f1a2a", tall: false, offsetTop: 0,
    },
    {
      src: "/port2.png",
      label: "Family", accent: "#1a1a0f", tall: true, offsetTop: 36,
    },
  ];
 
  return (
    <>
      <style>{`
        @keyframes aboutShimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .about-photo-wrap { position: relative; overflow: hidden; border-radius: 16px; cursor: default; }
        .about-photo-wrap img { transition: transform 0.55s cubic-bezier(0.4,0,0.2,1); }
        .about-photo-wrap:hover img { transform: scale(1.07); }
        .about-photo-wrap .about-label {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 20px 16px 14px;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          opacity: 0; transition: opacity 0.3s ease;
        }
        .about-photo-wrap:hover .about-label { opacity: 1; }
 
        @keyframes founderShimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .founder-card {
          transition: box-shadow 0.35s ease, border-color 0.3s ease;
        }
        .founder-card:hover {
          box-shadow: 0 20px 56px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.2) !important;
        }
        .founder-photo-inner img {
          transition: transform 0.55s cubic-bezier(0.4,0,0.2,1);
        }
        .founder-card:hover .founder-photo-inner img {
          transform: scale(1.05);
        }
      `}</style>
 
      <section style={{ padding: "100px clamp(20px,5vw,60px)", backgroundColor: "#03000d",
  backgroundImage: `
    radial-gradient(ellipse 70% 60% at 10% 20%, rgba(105,56,239,0.55) 0%, transparent 55%),
    radial-gradient(ellipse 50% 50% at 85% 15%, rgba(0,210,180,0.3) 0%, transparent 45%),
    radial-gradient(ellipse 60% 50% at 50% 85%, rgba(220,80,220,0.25) 0%, transparent 50%),
    radial-gradient(ellipse 40% 40% at 80% 80%, rgba(30,80,240,0.2) 0%, transparent 40%)
  `, 
        minHeight: "100vh" }}>
        <div style={
          {
          maxWidth: 1200, margin: "0 auto",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px,6vw,90px)", alignItems: "start",
        }}>
 
          {/* ── LEFT: Photo collage ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {ABOUT_PHOTOS.map((p, i) => (
              <AboutPhotoCard key={i} photo={p} />
            ))}
          </div>
 
          {/* ── RIGHT: Text + Founder card ── */}
          <div>
            {/* Eyebrow */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <div style={{ height: 1, width: 40, background: "#c9a84c", flexShrink: 0 }} />
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 11, letterSpacing: 3.5, color: "#c9a84c", textTransform: "uppercase" }}>Our Story</span>
            </div>
 
            {/* Headline */}
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(30px,4vw,50px)", fontWeight: 600, color: "#fff", marginBottom: 22, lineHeight: 1.18 }}>
              38 Years of Capturing<br />
              <span style={{ color: "#c9a84c" }}>Life's Most Beautiful</span><br />
              Moments
            </h2>
 
            {/* Body */}
            <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.9, marginBottom: 18, fontSize: 15 }}>
              Founded in Uthukottai  by Mr. Bala K, Mayuri Digital Studio began as a small portrait studio
              serving the local community. Today we are one of the most trusted studios in Tiruvallur District,
              having covered over 1,200 events and served 500+ happy families.
            </p>
            <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.9, marginBottom: 32, fontSize: 15 }}>
              Our photographers blend candid storytelling with artful composition — every frame we deliver tells a
              story worth preserving for generations.
            </p>
 
            {/* ── FOUNDER CARD ── */}
            <FounderCard />
 
            {/* Stats strip */}
            <div style={{
              display: "flex", gap: 0, marginTop: 28,
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 12, overflow: "hidden",
            }}>
              {[["500+","Clients"],["1,200+","Events"],["38","Years"],["98%","5★ Reviews"]].map(([n, l], i) => (
                <div key={l} style={{
                  flex: 1, textAlign: "center", padding: "20px 10px",
                  borderRight: i < 3 ? "1px solid rgba(201,168,76,0.12)" : "none",
                  background: "rgba(201,168,76,0.03)",
                }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: "#c9a84c", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.38)", letterSpacing: 0.5, marginTop: 5, textTransform: "uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
 
        </div>
      </section>
    </>
  );
}