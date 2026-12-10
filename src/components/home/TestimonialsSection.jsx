import SectionHeader from "../common/SectionHeader";
import StarRating from "../common/StarRating";

import { TESTIMONIALS } from "../../data/testimonials";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ padding: "100px clamp(20px,5vw,60px)", background: "#070012" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader eyebrow="What Clients Say" title={"Love Letters to Our Work"} sub="Don't just take our word for it — hear from the families we've had the honour to photograph." light />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 16, padding: 28, position: "relative",
            }}>
              <div style={{ fontSize: 48, color: "rgba(201,168,76,0.2)", fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: 16 }}>"</div>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 15, lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>{t.text}</p>
              <StarRating n={t.rating} />
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, #c9a84c44, #c9a84c22)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: "#c9a84c", fontSize: 12, letterSpacing: 1 }}>{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}