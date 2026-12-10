import { useState } from "react";
import { NAV_LINKS } from "../../data/navLinks";
import useWindowWidth from "../../hooks/useWindowWidth";

export default function Nav({
  active,
  setSection,
  scrollY,
  adminMode,
  setAdminMode,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const width = useWindowWidth();
  const isMobile = width < 768;

  const solid = scrollY > 60;
  const navSolid = solid || mobileOpen;

  // Smooth navigation handler
  const handleNavigation = (section) => {
    setMobileOpen(false);
    // If we're currently on the homepage and the target section exists
    // scroll to it instead of switching the rendered page.
    try {
      const el = document.getElementById(section);
      if (el && active === "home") {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    } catch (e) {
      // ignore DOM access errors in non-browser environments
    }

    setSection(section);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: navSolid ? "rgba(10,4,20,0.97)" : "transparent",
        backdropFilter: navSolid ? "blur(16px)" : "none",
        borderBottom: navSolid
          ? "1px solid rgba(201,168,76,0.15)"
          : "none",
        transition: "all 0.28s ease",
        padding: "0 clamp(16px,4vw,60px)",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <div
          onClick={() => handleNavigation("home")}
          style={{
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            lineHeight: 1,
            transition: "transform 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#c9a84c",
              letterSpacing: 2,
            }}
          >
            MAYURI DIGITAL
          </span>

          <span
            style={{
              fontSize: 10,
              letterSpacing: 4,
              color: "rgba(255,255,255,0.5)",
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            Studio
          </span>
        </div>

        {/* Navigation Links */}
        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "center",
          }}
        >
          {/* Desktop links */}
          <div style={{ display: isMobile ? "none" : "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map((l) => {
              const key = l.toLowerCase();
              const isActive = active === key;

              return (
                <button
                  key={l}
                  onClick={() => handleNavigation(key)}
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 13,
                    letterSpacing: 1.5,
                    color: isActive ? "#c9a84c" : "rgba(255,255,255,0.75)",
                    fontFamily: "'Playfair Display', serif",
                    textTransform: "uppercase",
                    position: "relative",
                    paddingBottom: 6,
                    transition: "color 200ms ease",
                  }}
                >
                  {l}

                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 2,
                      background: "#c9a84c",
                      transform: (isActive || hovered === key) ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "center",
                      transition: "transform 260ms cubic-bezier(.2,.9,.2,1)",
                    }}
                  />
                </button>
              );
            })}

            {/* vertical divider */}
            <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.06)", marginLeft: 6, marginRight: 6 }} />
          </div>

          {/* Admin Anchor (desktop) */}
          <div style={{ display: isMobile ? "none" : "block" }}>
            <a
              onClick={() => setAdminMode(!adminMode)}
              style={{
                cursor: "pointer",
                fontSize: 13,
                letterSpacing: 1.5,
                color: adminMode ? "#c9a84c" : "rgba(255,255,255,0.75)",
                fontFamily: "'Playfair Display', serif",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              {adminMode ? "⬅️Exit" : "Hello😊"}
            </a>
          </div>

          {/* Mobile hamburger */}
          <div style={{ display: isMobile ? "block" : "none" }}>
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((s) => !s)}
              style={{
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              <span style={{ position: "relative", width: 20, height: 14, display: "inline-block" }}>
                <span style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 2,
                  background: "#fff",
                  borderRadius: 2,
                  transformOrigin: "center",
                  transition: "transform 240ms ease, top 240ms ease, opacity 160ms ease",
                  top: mobileOpen ? 6 : 0,
                  transform: mobileOpen ? "rotate(45deg)" : "rotate(0)"
                }} />
                <span style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 2,
                  background: "#fff",
                  borderRadius: 2,
                  top: 6,
                  opacity: mobileOpen ? 0 : 1,
                  transition: "opacity 180ms ease"
                }} />
                <span style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 2,
                  background: "#fff",
                  borderRadius: 2,
                  transformOrigin: "center",
                  transition: "transform 240ms ease, top 240ms ease",
                  top: mobileOpen ? 6 : 12,
                  transform: mobileOpen ? "rotate(-45deg)" : "rotate(0)"
                }} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer + overlay */}
      {isMobile && mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.45)",
              zIndex: 1100,
            }}
          />

          <div
            style={{
              position: "fixed",
              left: 0,
              right: 0,
              top: 72,
              zIndex: 1200,
              background: "rgba(10,4,20,0.99)",
              borderBottom: "1px solid rgba(201,168,76,0.12)",
              animation: "slideDown 260ms ease forwards",
              padding: "18px clamp(16px,4vw,40px)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {NAV_LINKS.map((l) => {
                const key = l.toLowerCase();
                const isActive = active === key;
                return (
                  <button
                    key={l}
                    onClick={() => handleNavigation(key)}
                    style={{
                      textAlign: "left",
                      padding: "12px 10px",
                      background: "transparent",
                      border: "none",
                      color: isActive ? "#c9a84c" : "#fff",
                      fontSize: 16,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ width: 18 }}>{isActive ? "▶" : ""}</span>
                    <span
                      style={{
                        flex: 1,
                        textTransform: "uppercase",
                        letterSpacing: 1.5,
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      {l}
                    </span>
                  </button>
                );
              })}

              <div style={{ height: 1, background: "rgba(255,255,255,0.04)", margin: "8px 0" }} />

              {/* Admin Anchor (mobile) */}
              <a
                onClick={() => { setAdminMode(!adminMode); setMobileOpen(false); }}
                style={{
                  padding: "12px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: adminMode ? "#c9a84c" : "rgba(255,255,255,0.75)",
                  fontSize: 16,
                  letterSpacing: 1.5,
                  fontFamily: "'Playfair Display', serif",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  textDecoration: "none",
                }}
              >
                <span style={{ width: 18 }}>{adminMode ? "▶" : ""}</span>
                <span style={{ flex: 1 }}>{adminMode ? "Exit" : "Hello"}</span>
              </a>
            </div>

            <style>{`
              @keyframes slideDown {
                from { transform: translateY(-8px); opacity: 0 }
                to   { transform: translateY(0);    opacity: 1 }
              }
            `}</style>
          </div>
        </>
      )}
    </nav>
  );
}