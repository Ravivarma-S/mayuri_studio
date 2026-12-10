import { useState } from "react";
import AdminLogin from "./AdminLogin";

const FORM_SHEET_LINK =
  "https://docs.google.com/spreadsheets/d/1rpUNePd_DhzlLA4w1dQOin6x-Mh7QgF8vwlKgcgoqK0/edit?resourcekey=&gid=1241582864#gid=1241582864";

const GOOGLE_FORM_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLSexSEz3KuDMYRFUMEic6X6B7sVSW5MhL2L__-OzI0-_AHvPKA/viewform?usp=header";

export default function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) return <AdminLogin onLogin={() => setLoggedIn(true)} />;

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#04000e",
        paddingTop: 72,
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
      }}
    >
      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 220,
          flexShrink: 0,
          background: "rgba(0,0,0,0.4)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          padding: "32px 0",
          minHeight: "calc(100vh - 72px)",
          position: "relative",
        }}
      >
        <div
          style={{
            padding: "0 20px 28px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 18,
              color: "#c9a84c",
            }}
          >
            Admin Panel
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>
            Lumière Studio
          </div>
        </div>

        <div
          style={{
            width: "100%",
            background: "rgba(201,168,76,0.1)",
            borderLeft: "3px solid #c9a84c",
            color: "#c9a84c",
            padding: "12px 20px",
            fontSize: 13,
            letterSpacing: 0.5,
          }}
        >
          📅 Bookings
        </div>

        <div style={{ padding: "20px 16px 0" }}>
          <a
            href={FORM_SHEET_LINK}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(201,168,76,0.08)",
              border: "1px solid rgba(201,168,76,0.25)",
              borderRadius: 8,
              padding: "10px 14px",
              color: "#c9a84c",
              fontSize: 12,
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: 0.4,
              transition: "background 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,0.18)";
              e.currentTarget.style.boxShadow = "0 4px 18px rgba(201,168,76,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,0.08)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span style={{ fontSize: 15 }}>📋</span>
            <span>View Registration Responses</span>
            <span style={{ marginLeft: "auto", opacity: 0.5, fontSize: 10 }}>↗</span>
          </a>
        </div>

        <button
          onClick={() => setLoggedIn(false)}
          style={{
            position: "absolute",
            bottom: 24,
            left: 20,
            fontSize: 12,
            color: "rgba(255,255,255,0.3)",
            background: "none",
            border: "none",
            cursor: "pointer",
            letterSpacing: 1,
          }}
        >
          ⟵ Logout
        </button>
      </aside>

      {/* ── Main ── */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px clamp(20px, 4vw, 64px)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 38,
              color: "#fff",
              margin: "0 0 10px",
              fontWeight: 700,
            }}
          >
            Bookings
          </h2>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, margin: 0 }}>
            Add a new booking or review all registration responses
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
            width: "100%",
            maxWidth: 600,
          }}
        >
          {/* Card 1 — Add Booking → Google Form */}
          <a
            href={GOOGLE_FORM_LINK}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              background:
                "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.04))",
              border: "1px solid rgba(201,168,76,0.3)",
              borderRadius: 16,
              padding: "40px 28px",
              textDecoration: "none",
              transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(201,168,76,0.2)";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: "50%",
                background: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
              }}
            >
              ✚
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 21,
                  color: "#c9a84c",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                Add Instant Booking
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>
                Opens the Google registration form in a new tab
              </div>
            </div>
            <span
              style={{
                fontSize: 11,
                color: "rgba(201,168,76,0.55)",
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              Open Form ↗
            </span>
          </a>

          {/* Card 2 — Responses → Google Sheet */}
          <a
            href={FORM_SHEET_LINK}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: "40px 28px",
              textDecoration: "none",
              transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
              }}
            >
              📋
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 21,
                  color: "#fff",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                Registration Responses
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>
                View all submitted entries in Google Sheets
              </div>
            </div>
            <span
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.3)",
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              Open Sheet ↗
            </span>
          </a>
        </div>
      </main>
    </section>
  );
}