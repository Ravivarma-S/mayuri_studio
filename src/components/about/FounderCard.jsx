import { useState, useEffect } from "react";
export default function FounderCard() {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  const [showModal, setShowModal] = useState(false);
 
  // ↓ Replace with your actual founder photo (placed in `public/`)
  // Using an existing public image so the round avatar shows the photo instead of initials.
  const FOUNDER_PHOTO = //"/port.jpg"; // put your chosen image in public/
   "/dad.jpeg"

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setShowModal(false); };
    if (showModal) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showModal]);
 
  return (
    <div
      className="founder-card"
      style={{
        display: "flex", alignItems: "center", gap: 20,
        background: "linear-gradient(135deg, rgba(201,168,76,0.07) 0%, rgba(255,255,255,0.025) 100%)",
        border: "1px solid rgba(201,168,76,0.22)",
        borderRadius: 16, padding: "20px 24px",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Decorative gold line top-left */}
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: 60, height: 2,
        background: "linear-gradient(90deg, #c9a84c, transparent)",
      }} />
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: 2, height: 60,
        background: "linear-gradient(180deg, #c9a84c, transparent)",
      }} />
 
      {/* Photo circle */}
      <div
        className="founder-photo-inner"
        onClick={() => setShowModal(true)}
        style={{
          width: 90, height: 90, borderRadius: "50%",
          overflow: "hidden", flexShrink: 0, position: "relative",
          border: "2px solid rgba(201,168,76,0.45)",
          background: "#1a0a2e",
          boxShadow: "0 0 0 4px rgba(201,168,76,0.08)",
          cursor: 'pointer'
        }}
      >
        {/* Shimmer */}
        {!loaded && !err && (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(90deg, #1a0a2e 0%, rgba(255,255,255,0.07) 50%, #1a0a2e 100%)",
            backgroundSize: "200% 100%",
            animation: "founderShimmer 1.7s infinite",
          }} />
        )}
 
        {/* Founder photo */}
        {!err ? (
          <img
            src={FOUNDER_PHOTO}
            alt="Mr. Bala K — Founder"
            onLoad={() => setLoaded(true)}
            onError={() => setErr(true)}
            style={{
              width: "100%", height: "100%", objectFit: "cover", objectPosition: "top",
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.45s ease",
            }}
          />
        ) : (
          /* Fallback initials avatar */
          <div style={{
            width: "100%", height: "100%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 32, fontWeight: 700, color: "#c9a84c",
            background: "linear-gradient(135deg, #1a0a2e, #2a1040)",
          }}>
            BK
          </div>
        )}
      </div>

      {/* Image modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.85)",
            zIndex: 9999,
            padding: 24,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ position: "relative", maxWidth: "90vw", maxHeight: "90vh", borderRadius: 8, overflow: "hidden" }}
          >
            <button
              aria-label="Close"
              onClick={() => setShowModal(false)}
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                zIndex: 3,
                background: "rgba(0,0,0,0.45)",
                color: "#fff",
                border: "none",
                padding: "6px 10px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              ✕
            </button>

            {!err ? (
              <img
                src={FOUNDER_PHOTO}
                alt="Mr. Bala K — Founder (large)"
                style={{
                  display: "block",
                  maxWidth: "90vw",
                  maxHeight: "90vh",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                }}
              />
            ) : (
              <div style={{ width: 480, height: 360, display: "flex", alignItems: "center", justifyContent: "center", color: "#c9a84c", background: "#1a0a2e" }}>BK</div>
            )}
          </div>
        </div>
      )}
 
      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 10, color: "#c9a84c", letterSpacing: 3,
          textTransform: "uppercase", marginBottom: 6, fontFamily: "'Playfair Display', serif",
        }}>
          Meet the Founder
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 22, fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 5,
        }}>
          Mr. Bala K
        </div>
        <div style={{
          fontSize: 12.5, color: "rgba(255,255,255,0.45)", lineHeight: 1.65,
        }}>
          Founder &amp; Chief Photographer · 38 years of experience capturing
          life's most precious moments across Tamil Nadu.
        </div>
 
        {/* Social / contact pills */}
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {[["📞","Call","tel:+919843281298"],["💬","WhatsApp","https://wa.me/9843281298"]].map(([icon, label, href]) => {
            const commonStyle = {
              display: "inline-flex", alignItems: "center", gap: 5,
              fontSize: 11, color: "rgba(255,255,255,0.5)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              padding: "4px 10px", borderRadius: 20, cursor: "pointer",
              transition: "color 0.2s, border-color 0.2s",
              textDecoration: "none",
            };

            const handleMouseEnter = e => { e.currentTarget.style.color = "#c9a84c"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)"; };
            const handleMouseLeave = e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; };

            if (href) {
              return (
                <a key={label} href={href} target={href.startsWith('http') ? "_blank" : undefined} rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
                  style={commonStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {icon} {label}
                </a>
              );
            }

            return (
              <span key={label} style={commonStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>{icon} {label}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
}