import SectionHeader from "../common/SectionHeader";

const WHATSAPP_LINK =
  "https://api.whatsapp.com/send/?phone=9843281298&text&type=phone_number&app_absent=0";

export default function ContactSection() {
  return (
    <section id="contact" style={{ padding: "100px clamp(20px,5vw,60px)",backgroundColor: "#03000d",
  backgroundImage: `
    radial-gradient(ellipse 70% 60% at 10% 20%, rgba(105,56,239,0.55) 0%, transparent 55%),
    radial-gradient(ellipse 50% 50% at 85% 15%, rgba(0,210,180,0.3) 0%, transparent 45%),
    radial-gradient(ellipse 60% 50% at 50% 85%, rgba(220,80,220,0.25) 0%, transparent 50%),
    radial-gradient(ellipse 40% 40% at 80% 80%, rgba(30,80,240,0.2) 0%, transparent 40%)
  `, }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Get in Touch"
          title={"Let's Create Together"}
          sub="Ready to book, or just have questions? Reach out — we'd love to hear about your story."
          light
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60 }}>

          {/* ── Left: contact info ── */}
          <div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "#c9a84c", marginBottom: 24 }}>
              Find Us
            </h3>
            {[
              ["📍", "Address",       "No. 2, Nagalapuram Road,\nUthukottai – 602 026, Tamil Nadu"],
              ["📞", "Phone",         "+91 9843281298 / +91 9443640498"],
              ["✉️", "Email",         "mayuribalak1974@gmail.com"],
              ["⏰", "Working Hours", "Sun – Sat  ( 9:00 AM – 10:00 PM )"],
            ].map(([icon, label, value]) => (
              <div key={label} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: "#c9a84c", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-line" }}>
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Right: WhatsApp CTA ── */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 20,
                padding: "56px 44px",
                textAlign: "center",
                width: "100%",
                maxWidth: 440,
              }}
            >
              {/* WhatsApp icon circle */}
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "rgba(37,211,102,0.1)",
                  border: "1px solid rgba(37,211,102,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 28px",
                  fontSize: 36,
                }}
              >
                💬
              </div>

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 28,
                  color: "#fff",
                  fontWeight: 700,
                  margin: "0 0 12px",
                }}
              >
                Chat with Us
              </h3>

              <p
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 14,
                  lineHeight: 1.7,
                  margin: "0 0 36px",
                }}
              >
                The fastest way to reach us is on WhatsApp.
                <br />
                We typically reply within minutes.
              </p>

              {/* Gold divider */}
              <div
                style={{
                  width: 48,
                  height: 1,
                  background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
                  margin: "0 auto 36px",
                }}
              />

              {/* WhatsApp button */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  width: "100%",
                  background: "linear-gradient(135deg, #25d366, #1ebe5d)",
                  color: "#fff",
                  border: "none",
                  padding: "16px 28px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  borderRadius: 10,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  textDecoration: "none",
                  boxShadow: "0 8px 32px rgba(37,211,102,0.25)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(37,211,102,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(37,211,102,0.25)";
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                click here
              </a>

              {/* Phone nudge */}
              <p style={{ marginTop: 20, fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
                Or call us at{" "}
                <a
                  href="tel:+919843281298"
                  style={{ color: "rgba(201,168,76,0.6)", textDecoration: "none" }}
                >
                  +91 98432 81298
                </a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}