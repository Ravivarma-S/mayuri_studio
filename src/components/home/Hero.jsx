import { useState, useEffect } from "react";

export default function Hero({ setSection }) {
  const words = ["Timeless", "Elegant", "Unforgettable"];
  const [wi, setWi] = useState(0);
  const [fade, setFade] = useState(true);

  // Background slideshow images (from public/)
  const BG_IMAGES = ["/wed2.png", "/bride.png" ,"/port2.png", "/wed.jpg"];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    // cycle headline words
    const w = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWi(p => (p + 1) % words.length);
        setFade(true);
      }, 400);
    }, 1800);

    return () => clearInterval(w);
  }, []);

  useEffect(() => {
    // preload images
    BG_IMAGES.forEach(src => { const img = new Image(); img.src = src; });

    const t = setInterval(() => {
      setBgIndex(i => (i + 1) % BG_IMAGES.length);
    }, 1800);

    return () => clearInterval(t);
  }, []);
  return (
    <section id="home" style={{
      minHeight: "100vh", position: "relative", display: "flex", alignItems: "center",
      overflow: "hidden",
    }}>
      {/* Background slideshow (covers hero area) */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }} aria-hidden>
        {BG_IMAGES.map((src, i) => (
          <div key={src} style={{
            position: "absolute", inset: 0,
            backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center",
            transition: "opacity 1s ease", opacity: i === bgIndex ? 1 : 0,
          }} />
        ))}
        {/* subtle dark overlay to keep content readable */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(5,0,16,0.6) 0%, rgba(18,0,42,0.55) 40%, rgba(26,5,53,0.48) 70%, rgba(5,0,16,0.6) 100%)" }} />
      </div>
      {/* decorative circles */}
      {[["60%","10%",600,"rgba(201,168,76,0.04)"],["10%","70%",400,"rgba(138,43,226,0.06)"],["80%","80%",300,"rgba(201,168,76,0.03)"]].map(([l,t,s,c],i) => (
        <div key={i} style={{ position: "absolute", left: l, top: t, width: s, height: s, borderRadius: "50%", background: c, filter: "blur(60px)", pointerEvents: "none" }} />
      ))}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 1px 1px, rgba(201,168,76,0.06) 1px, transparent 0)", backgroundSize: "48px 48px" }} />
      {/* floating camera icons */}
      {["📷","🎞️","✨","🖼️","💫"].map((e,i) => (
        <div key={i} style={{
          position: "absolute", fontSize: 28, opacity: 0.12, animation: `float${i} ${6+i}s ease-in-out infinite`,
          left: `${15+i*18}%`, top: `${20+i*12}%`, animationDelay: `${i*0.8}s`,
          filter: "blur(0.5px)",
        }}>{e}</div>
      ))}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "0 clamp(20px,5vw,60px)", paddingTop: 80 }}>
        <div style={{ maxWidth: 740 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <div style={{ height: 1, width: 60, background: "#c9a84c" }} />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, letterSpacing: 4, color: "#c9a84c", textTransform: "uppercase" }}>Uthukottai's Premier Studio</span>
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(44px,7vw,88px)", fontWeight: 600, color: "#fff", lineHeight: 1.05, margin: "0 0 8px" }}>
            Capturing
          </h1>
          <h1
  style={{
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "clamp(44px,7vw,88px)",
    fontWeight: 600,
    lineHeight: 1.05,
    margin: "0 0 24px",
    background: "linear-gradient(135deg, #c9a84c, #f0d080, #c9a84c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    opacity: fade ? 1 : 0,
    transform: fade
      ? "translateY(0px)"
      : "translateY(20px)",
    transition:
      "opacity 0.4s ease, transform 0.4s ease",
  }}
>
  {words[wi]}
</h1>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(44px,7vw,88px)", fontWeight: 300, color: "rgba(255,255,255,0.6)", lineHeight: 1.05, margin: "0 0 36px" }}>
            Moments
          </h1>
          <p style={{ fontSize: "clamp(15px,2vw,18px)", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, maxWidth: 520, marginBottom: 48 }}>
            Professional photography & print services in Uthukottai. From intimate portraits to grand weddings — we preserve your story in every frame.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => setSection("booking")} style={{
              background: "linear-gradient(135deg, #c9a84c, #a8893c)", color: "#0a0414",
              border: "none", padding: "16px 40px", fontSize: 14, letterSpacing: 2,
              fontWeight: 700, cursor: "pointer", borderRadius: 2, fontFamily: "'Playfair Display', serif",
              textTransform: "uppercase", transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 8px 32px rgba(201,168,76,0.3)",
            }} onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(201,168,76,0.45)"; }}
               onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = "0 8px 32px rgba(201,168,76,0.3)"; }}>
              Book a Session
            </button>
            {/* <button onClick={() => setSection("gallery")} style={{
              background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.3)",
              padding: "16px 40px", fontSize: 14, letterSpacing: 2, cursor: "pointer",
              borderRadius: 2, fontFamily: "'Playfair Display', serif", textTransform: "uppercase",
              transition: "border-color 0.2s, color 0.2s",
            }} onMouseEnter={e => { e.target.style.borderColor = "#c9a84c"; e.target.style.color = "#c9a84c"; }}
               onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.3)"; e.target.style.color = "#fff"; }}>
              
            </button> */}
          </div>
          <div style={{ display: "flex", gap: 48, marginTop: 72 }}>
            {[["600+","Happy Clients"],["1200+","Sessions Done"],["38","Years Experience"],["98%","5-Star Reviews"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: "#c9a84c", lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", letterSpacing: 1, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes float0 { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-20px) rotate(5deg)} }
        @keyframes float1 { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-15px) rotate(-3deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-25px)} }
        @keyframes float3 { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-18px) rotate(8deg)} }
        @keyframes float4 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-22px)} }
      `}</style>
    </section>
  );
}
 