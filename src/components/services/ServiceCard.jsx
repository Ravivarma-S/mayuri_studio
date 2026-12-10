import { useState } from "react";
import Badge from "../common/Badge";

export default function ServiceCard({ s, onBook }) {
  const [hov, setHov] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgErr, setImgErr] = useState(false);
 
  return (
    <>
      <style>{`
        .svc-book-btn:hover { background: #c9a84c !important; color: #0a0414 !important; }
        @keyframes svcShimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          borderRadius: 16, overflow: "hidden", cursor: "default",
          border: `1px solid ${hov ? "rgba(201,168,76,0.45)" : "rgba(255,255,255,0.07)"}`,
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s ease, border-color 0.3s",
          transform: hov ? "translateY(-6px)" : "none",
          boxShadow: hov ? "0 24px 64px rgba(0,0,0,0.55), 0 0 0 1px rgba(201,168,76,0.15)" : "0 4px 20px rgba(0,0,0,0.3)",
          background: "#0a0018",
          display: "flex", flexDirection: "column",
        }}
      >
        {/* ── Image banner ── */}
        <div style={{ position: "relative", height: 200, overflow: "hidden", flexShrink: 0, background: s.accent || "#0e0520" }}>
          {/* Shimmer skeleton */}
          {!imgLoaded && !imgErr && (
            <div style={{
              position: "absolute", inset: 0, zIndex: 1,
              background: `linear-gradient(90deg, ${s.accent || "#0e0520"} 0%, rgba(255,255,255,0.06) 50%, ${s.accent || "#0e0520"} 100%)`,
              backgroundSize: "200% 100%",
              animation: "svcShimmer 1.8s infinite",
            }} />
          )}
 
          {/* Actual photo */}
          {s.image && !imgErr && (
            <img
              src={s.image}
              alt={s.title}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgErr(true)}
              style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", zIndex: 0,
                opacity: imgLoaded ? 1 : 0,
                transition: "opacity 0.5s ease, transform 0.5s ease",
                transform: hov ? "scale(1.06)" : "scale(1)",
              }}
            />
          )}
 
          {/* Emoji fallback */}
          {(!s.image || imgErr) && (
            <div style={{
              position: "absolute", inset: 0, zIndex: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 56,
            }}>
              {s.icon}
            </div>
          )}
 
          {/* Dark gradient overlay — heavier at bottom for text readability */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 2,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 100%)",
          }} />
 
          {/* Tag badge top-left */}
          {s.tag && (
            <div style={{
              position: "absolute", top: 14, left: 14, zIndex: 3,
              background: "rgba(201,168,76,0.2)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(201,168,76,0.5)", color: "#c9a84c",
              fontSize: 10, fontWeight: 700, padding: "3px 10px",
              borderRadius: 20, letterSpacing: 1.5, textTransform: "uppercase",
            }}>
              {s.tag}
            </div>
          )}
 
          {/* Category chip top-right */}
          <div style={{
            position: "absolute", top: 14, right: 14, zIndex: 3,
            background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)",
            fontSize: 10, padding: "3px 10px", borderRadius: 20,
            letterSpacing: 1, textTransform: "uppercase",
          }}>
            {s.category}
          </div>
 
          {/* Icon bottom-right, small — visible even on real photo */}
          <div style={{
            position: "absolute", bottom: 14, right: 14, zIndex: 3,
            fontSize: 22, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.6))",
            opacity: 0.9,
          }}>
            {s.icon}
          </div>
        </div>
 
        {/* ── Content body ── */}
        <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: 21, fontWeight: 600,
            color: "#fff", margin: "0 0 10px", lineHeight: 1.25,
            transition: "color 0.2s",
            ...(hov ? { color: "#f0e0b0" } : {}),
          }}>
            {s.title}
          </h3>
          <p style={{
            fontSize: 13.5, color: "rgba(255,255,255,0.52)", lineHeight: 1.75,
            marginBottom: 20, flex: 1,
          }}>
            {s.desc}
          </p>
 
          {/* Price + Book row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div>
              {/* <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 3 }}>
                Starting at
              </div> */}
              {/* <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: "#c9a84c", lineHeight: 1 }}>
                {s.price}
              </div> */}
            </div>
            <button
              className="svc-book-btn"
              onClick={() => onBook(s)}
              style={{
                background: "transparent", border: "1px solid #c9a84c", color: "#c9a84c",
                padding: "10px 22px", fontSize: 11, letterSpacing: 1.5, cursor: "pointer",
                borderRadius: 3, fontFamily: "'Playfair Display', serif", textTransform: "uppercase",
                fontWeight: 700, transition: "background 0.2s, color 0.2s",
                flexShrink: 0,
              }}
            >
              <center>Book Now</center>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}