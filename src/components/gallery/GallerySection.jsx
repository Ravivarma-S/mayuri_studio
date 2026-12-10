import { useState, useCallback } from "react";

// ─── GALLERY DATA ─────────────────────────────────────────────────────────────
// To use real images: add an `image` field with any hosted URL.
// Recommended sources:
//   • Your own Cloudinary: https://res.cloudinary.com/YOUR_CLOUD/image/upload/v1/your-photo.jpg
//   • Uploaded to ImgBB / Uploadcare / any CDN
//   • Local (in a real project): import img from "./assets/wedding1.jpg"
//
// If `image` is omitted, the card shows the emoji placeholder instead.

const GALLERY = [
  {
    id: 1, cat: "", label: "", color: "#1e1030",
    emoji: "💍",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop",
    description: "A timeless outdoor wedding at sunrise — golden hour magic.",
  },
  {
    id: 2, cat: "", label: "", color: "#0f2218",
    emoji: "🎭",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80&auto=format&fit=crop",
    description: "High-contrast studio portrait with dramatic lighting.",
  },
  {
    id: 3, cat: "", label: "", color: "#2a0f1a",
    emoji: "🎂",
    image: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=800&q=80&auto=format&fit=crop",
    description: "Candid, colourful moments from a joyful first birthday.",
  },
  {
    id: 4, cat: "", label: "", color: "#0f1a2a",
    emoji: "💑",
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80&auto=format&fit=crop",
    description: "An intimate engagement shoot on Elliot's Beach, Chennai.",
  },
  {
    id: 5, cat: "", label: "", color: "#1a1a0f",
    emoji: "👨‍👩‍👧‍👦",
    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80&auto=format&fit=crop",
    description: "A warm multi-generation family portrait outdoors.",
  },
  {
    id: 6, cat: "", label: "", color: "#2a0f0f",
    emoji: "🌸",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80&auto=format&fit=crop",
    description: "Traditional Tamil wedding full of colour and celebration.",
  },
  {
    id: 7, cat: "", label: "", color: "#0f0f2a",
    emoji: "✨",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80&auto=format&fit=crop",
    description: "Clean, confident corporate headshot on neutral background.",
  },
  {
    id: 8, cat: "", label: "", color: "#0f2a2a",
    emoji: "🎈",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80&auto=format&fit=crop",
    description: "Surprise party candid — pure, unscripted joy.",
  },
  {
    id: 9, cat: "", label: "", color: "#1a0f2a",
    emoji: "🏡",
    // No image — will show emoji placeholder
    description: "A relaxed home portrait session at golden hour.",
  },
];

const CATS = ["All", "Wedding", "Portrait", "Birthday", "Engagement", "Family"];

// ─── IMAGE CARD ───────────────────────────────────────────────────────────────

function GalleryCard({ g, index, onClick }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const tall = index % 3 === 0;
  const showImg = g.image && !errored;

  return (
    <div
      onClick={() => onClick(g)}
      style={{
        borderRadius: 14, overflow: "hidden", cursor: "pointer",
        position: "relative", height: tall ? 380 : 270,
        background: g.color,
        border: "1px solid rgba(255,255,255,0.07)",
        transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s ease",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px) scale(1.015)";
        e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.5)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.boxShadow = "";
      }}
    >
      {/* Skeleton shimmer while loading */}
      {showImg && !loaded && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `linear-gradient(90deg, ${g.color} 0%, rgba(255,255,255,0.07) 50%, ${g.color} 100%)`,
          backgroundSize: "200% 100%",
          animation: "shimmer 1.6s infinite",
        }} />
      )}

      {/* Real image */}
      {showImg && (
        <img
          src={g.image}
          alt={g.label}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.5s ease",
            zIndex: 0,
          }}
        />
      )}

      {/* Emoji fallback */}
      {!showImg && (
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 72, zIndex: 0,
        }}>
          {g.emoji}
        </div>
      )}

      {/* Overlay gradient */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 2,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.75) 100%)",
        transition: "background 0.3s ease",
      }} />

      {/* Hover zoom icon */}
      <div style={{
        position: "absolute", top: 14, right: 14, zIndex: 3,
        width: 34, height: 34, borderRadius: "50%",
        background: "rgba(201,168,76,0.15)",
        border: "1px solid rgba(201,168,76,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, color: "#c9a84c",
        backdropFilter: "blur(6px)",
        opacity: 0,
        transition: "opacity 0.25s",
      }} className="zoom-icon">
        ⤢
      </div>

      {/* Caption */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 3,
        padding: "20px 18px 16px",
      }}>
        <div style={{
          fontSize: 10, color: "#c9a84c", letterSpacing: 2.5,
          textTransform: "uppercase", marginBottom: 5, fontWeight: 600,
        }}>
          {g.cat}
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: 18,
          color: "#fff", fontWeight: 600, lineHeight: 1.3,
        }}>
          {g.label}
        </div>
      </div>
    </div>
  );
}

// ─── LIGHTBOX ─────────────────────────────────────────────────────────────────

function Lightbox({ item, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  // Keyboard navigation
  useState(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && hasNext) { setImgLoaded(false); onNext(); }
      if (e.key === "ArrowLeft"  && hasPrev) { setImgLoaded(false); onPrev(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 2000,
        background: "rgba(0,0,0,0.93)",
        backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      {/* Close */}
      <button
        onClick={onClose}
        style={{
          position: "absolute", top: 20, right: 20,
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
          color: "#fff", width: 44, height: 44, borderRadius: "50%",
          fontSize: 18, cursor: "pointer", zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.2)"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
      >✕</button>

      {/* Prev */}
      {hasPrev && (
        <button
          onClick={e => { e.stopPropagation(); setImgLoaded(false); onPrev(); }}
          style={{
            position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff", width: 48, height: 48, borderRadius: "50%",
            fontSize: 20, cursor: "pointer", zIndex: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.2)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
        >‹</button>
      )}

      {/* Next */}
      {hasNext && (
        <button
          onClick={e => { e.stopPropagation(); setImgLoaded(false); onNext(); }}
          style={{
            position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff", width: 48, height: 48, borderRadius: "50%",
            fontSize: 20, cursor: "pointer", zIndex: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.2)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
        >›</button>
      )}

      {/* Content */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: 860, width: "100%",
          animation: "popIn 0.25s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* Image or emoji */}
        <div style={{
          borderRadius: 16, overflow: "hidden", position: "relative",
          background: item.color, maxHeight: "70vh",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "1px solid rgba(255,255,255,0.08)",
        }}>
          {item.image ? (
            <>
              {!imgLoaded && (
                <div style={{
                  position: "absolute", inset: 0,
                  background: `linear-gradient(90deg, ${item.color} 0%, rgba(255,255,255,0.06) 50%, ${item.color} 100%)`,
                  backgroundSize: "200% 100%", animation: "shimmer 1.6s infinite",
                }} />
              )}
              <img
                key={item.id}
                src={item.image}
                alt={item.label}
                onLoad={() => setImgLoaded(true)}
                style={{
                  width: "100%", maxHeight: "70vh", objectFit: "contain",
                  display: "block",
                  opacity: imgLoaded ? 1 : 0,
                  transition: "opacity 0.4s ease",
                }}
              />
            </>
          ) : (
            <div style={{ fontSize: 120, padding: "60px 0", textAlign: "center" }}>{item.emoji}</div>
          )}
        </div>

        {/* Caption bar */}
        <div style={{
          marginTop: 20, display: "flex", justifyContent: "space-between",
          alignItems: "flex-start", gap: 20, flexWrap: "wrap",
        }}>
          <div>
            <div style={{ fontSize: 10, color: "#c9a84c", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>
              {item.cat}
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "#fff", fontWeight: 600 }}>
              {item.label}
            </div>
            {item.description && (
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, marginTop: 6, lineHeight: 1.6 }}>
                {item.description}
              </div>
            )}
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", alignSelf: "flex-end", whiteSpace: "nowrap" }}>
            ← → keys to navigate · Esc to close
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN SECTION ─────────────────────────────────────────────────────────────

export default function GallerySection() {
  const [active, setActive]   = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = active === "All" ? GALLERY : GALLERY.filter(g => g.cat === active);
  const lightboxItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  const openLightbox  = useCallback((g) => setLightboxIdx(filtered.indexOf(g)), [filtered]);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevItem      = useCallback(() => setLightboxIdx(i => Math.max(0, i - 1)), []);
  const nextItem      = useCallback(() => setLightboxIdx(i => Math.min(filtered.length - 1, i + 1)), [filtered.length]);

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
        .gallery-card:hover .zoom-icon { opacity: 1 !important; }
        .filter-btn { transition: all 0.22s ease !important; }
        .filter-btn:hover {
          background: rgba(201,168,76,0.08) !important;
          border-color: rgba(201,168,76,0.5) !important;
          color: #c9a84c !important;
        }
      `}</style>

      <section style={{
        padding: "100px clamp(20px,5vw,60px)",
        backgroundColor: "#03000d",
backgroundImage: `
  radial-gradient(ellipse 70% 60% at 10% 20%, rgba(105,56,239,0.55) 0%, transparent 55%),
  radial-gradient(ellipse 50% 50% at 85% 15%, rgba(0,210,180,0.3) 0%, transparent 45%),
  radial-gradient(ellipse 60% 50% at 50% 85%, rgba(220,80,220,0.25) 0%, transparent 50%),
  radial-gradient(ellipse 40% 40% at 80% 80%, rgba(30,80,240,0.2) 0%, transparent 40%)
`,
minHeight: "100vh",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: "#c9a84c", marginBottom: 12 }}>
              Our Portfolio
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,5vw,52px)", fontWeight: 600, color: "#fff", margin: "0 0 16px", lineHeight: 1.15 }}>
              Gallery
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
              A curated collection of our finest work across every genre.
            </p>
          </div>

          {/* Filter pills */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 52, flexWrap: "wrap" }}>
            {CATS.map(c => {
              const isActive = active === c;
              const count = c === "All" ? GALLERY.length : GALLERY.filter(g => g.cat === c).length;
              return (
                <button
                  key={c}
                  className="filter-btn"
                  onClick={() => setActive(c)}
                  style={{
                    background:   isActive ? "rgba(201,168,76,0.15)" : "transparent",
                    border:       `1px solid ${isActive ? "#c9a84c" : "rgba(255,255,255,0.15)"}`,
                    color:        isActive ? "#c9a84c" : "rgba(255,255,255,0.5)",
                    padding:      "8px 20px", fontSize: 12, cursor: "pointer",
                    borderRadius: 20, letterSpacing: 1, textTransform: "uppercase",
                    display:      "flex", alignItems: "center", gap: 7,
                  }}
                >
                  {c}
                  <span style={{
                    background: isActive ? "rgba(201,168,76,0.25)" : "rgba(255,255,255,0.08)",
                    color:      isActive ? "#c9a84c" : "rgba(255,255,255,0.35)",
                    fontSize: 10, fontWeight: 700, padding: "1px 7px",
                    borderRadius: 10, letterSpacing: 0,
                  }}>{count}</span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
            gap: 20,
          }}>
            {filtered.map((g, i) => (
              <div key={g.id} className="gallery-card">
                <GalleryCard g={g} index={i} onClick={openLightbox} />
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 20px", color: "rgba(255,255,255,0.25)" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📷</div>
              <div style={{ fontSize: 16 }}>No photos in this category yet</div>
            </div>
          )}

          {/* Upload your own CTA */}
          {/* <div style={{
            marginTop: 56, textAlign: "center",
            padding: "32px", borderRadius: 14,
            border: "1px dashed rgba(201,168,76,0.2)",
            background: "rgba(201,168,76,0.03)",
          }}>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", lineHeight: 1.8 }}>
              📸 &nbsp;Want to add your own photos?&nbsp;
              <span style={{ color: "#c9a84c" }}>Update the <code style={{ background: "rgba(201,168,76,0.1)", padding: "2px 8px", borderRadius: 4, fontSize: 12 }}>image</code> field in the GALLERY array</span>
              &nbsp;with your Cloudinary / CDN URL, or import local files in a real project.
            </div>
          </div> */}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxItem && (
        <Lightbox
          item={lightboxItem}
          onClose={closeLightbox}
          onPrev={prevItem}
          onNext={nextItem}
          hasPrev={lightboxIdx > 0}
          hasNext={lightboxIdx < filtered.length - 1}
        />
      )}
    </>
  );
}