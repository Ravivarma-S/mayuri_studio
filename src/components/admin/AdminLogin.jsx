import { useState } from "react";

 
 
const STATUS_COLORS = { confirmed: "#22c55e", pending: "#f5c842", completed: "#3b82f6", cancelled: "#ef4444" };
 
export default function AdminLogin({ onLogin }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState(false);
  const [show, setShow] = useState(false);
  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "12px 16px", fontSize: 14, borderRadius: 6, outline: "none", boxSizing: "border-box", fontFamily: "inherit" };
  function doLogin() { if (u === "bala" && p === "mayurib0022") { onLogin(); } else { setErr(true); } }
  return (
    <section style={{ minHeight: "100vh", background: "#04000e", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 20, padding: "48px 40px", maxWidth: 400, width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, color: "#c9a84c", marginBottom: 4 }}>Mayuri</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: 3, textTransform: "uppercase" }}>Admin Dashboard</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 1, display: "block", marginBottom: 8, textTransform: "uppercase" }}>Username</label>
          <input style={inputStyle} value={u} onChange={e => setU(e.target.value)} placeholder="admin" />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 1, display: "block", marginBottom: 8, textTransform: "uppercase" }}>Password</label>
          <div style={{ position: "relative" }}>
            <input
              style={{ ...inputStyle, paddingRight: 48 }}
              type={show ? "text" : "password"}
              value={p}
              onChange={e => setP(e.target.value)}
              placeholder="••••••••••"
              onKeyDown={e => e.key === "Enter" && doLogin()}
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow(s => !s)}
              style={{
                position: "absolute",
                right: 8,
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                color: "rgba(255,255,255,0.65)",
                cursor: "pointer",
                fontSize: 13,
                padding: 6,
                lineHeight: 1
              }}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        {err && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 16, textAlign: "center" }}>Invalid credentials.</p>}
        <button onClick={doLogin} style={{ width: "100%", background: "linear-gradient(135deg, #c9a84c, #a8893c)", color: "#0a0414", border: "none", padding: "14px", fontSize: 13, fontWeight: 700, cursor: "pointer", borderRadius: 6, letterSpacing: 2, textTransform: "uppercase" }}>Login →</button>
        {/* <p style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "rgba(255,255,255,0.25)" }}>Demo: admin / lumiere2025</p> */}
      </div>
    </section>
  );
}