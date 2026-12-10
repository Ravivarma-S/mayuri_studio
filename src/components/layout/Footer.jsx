export default function Footer({ setSection }) {
  return (
    <footer style={{ background: "#02000a", borderTop: "1px solid rgba(201,168,76,0.1)", padding: "60px clamp(20px,5vw,60px) 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: "#c9a84c", letterSpacing: 2, marginBottom: 8 }}>Mayuri Digital</div>
            <div style={{ fontSize: 11, letterSpacing: 4, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: 16 }}>Studio</div>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, lineHeight: 1.8, maxWidth: 280 }}>
              Capturing timeless moments in TamilNadu since 2000. Every frame tells a story that will last a lifetime.
            </p>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#c9a84c", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Services</div>
            {["Weddings","Portraits","Birthday","Engagement","Photo Printing"].map(s => (
              <div key={s} onClick={() => setSection("services")} style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#c9a84c"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#c9a84c", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Quick Links</div>
            {["Home","Gallery","Booking","About","Contact"].map(l => (
              <div key={l} onClick={() => setSection(l.toLowerCase())} style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#c9a84c"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#c9a84c", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Contact</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 2 }}>
              No. 2, Nagalapuram Road , Uthukottai – 602 026, Tamil Nadu<br />
              +91 9843281298<br />
              mayuribalak1974@gmail.com<br />
              Sun – Sat: 9AM – 10PM
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>© 2000 Mayuri Digital Photography Studio. All rights reserved.</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}></div>
        </div>
      </div>
    </footer>
  );
}