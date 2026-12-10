export default function SectionHeader({ eyebrow, title, sub, light }) {
  const c = light ? "#fff" : "#1a0a2e";
  const m = light ? "rgba(255,255,255,0.55)" : "#7a5c8a";
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: "#c9a84c", marginBottom: 12 }}>{eyebrow}</div>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, color: c, margin: "0 0 16px", lineHeight: 1.15 }}>{title}</h2>
      {sub && <p style={{ fontSize: 16, color: m, maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>{sub}</p>}
    </div>
  );
}