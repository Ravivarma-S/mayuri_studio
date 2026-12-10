import SectionHeader from "../common/SectionHeader";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  .booking-section {
    position: relative;
    overflow: hidden;
    padding: 120px clamp(20px, 5vw, 80px);
    min-height: 65vh;
    background-color: #04000f;
    background-image:
     background-color: #03000d;
background-image:
  radial-gradient(ellipse 70% 60% at 10% 20%, rgba(105,56,239,0.55) 0%, transparent 55%),
  radial-gradient(ellipse 50% 50% at 85% 15%, rgba(0,210,180,0.3) 0%, transparent 45%),
  radial-gradient(ellipse 60% 50% at 50% 85%, rgba(220,80,220,0.25) 0%, transparent 50%),
  radial-gradient(ellipse 40% 40% at 80% 80%, rgba(30,80,240,0.2) 0%, transparent 40%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
  }

  /* Subtle animated orb */
  .booking-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle 600px at 15% 40%, rgba(139, 92, 246, 0.10), transparent),
      radial-gradient(circle 400px at 85% 60%, rgba(34, 197, 94, 0.05), transparent);
    pointer-events: none;
    z-index: 0;
  }

  /* Star-like noise texture */
  .booking-section::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg width='400' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    opacity: 0.4;
    pointer-events: none;
    z-index: 0;
  }

  .booking-inner {
    position: relative;
    z-index: 1;
    max-width: 680px;
    width: 100%;
    margin: 0 auto;
    text-align: center;
  }

  /* Decorative pill tag above eyebrow */
  .booking-pill {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: rgba(139, 92, 246, 0.12);
    border: 1px solid rgba(139, 92, 246, 0.25);
    color: #c4b5fd;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 6px 14px;
    border-radius: 999px;
    margin-bottom: 24px;
  }

  .booking-pill-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #8b5cf6;
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.75); }
  }

  /* Divider line */
  .booking-divider {
    width: 48px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent);
    margin: 28px auto;
  }

  /* Sub text */
  .booking-sub {
    color: rgba(255,255,255,0.45);
    font-size: 15px;
    font-weight: 300;
    letter-spacing: 0.01em;
    line-height: 1.7;
    margin-bottom: 48px;
  }

  /* CTA button */
  .booking-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 17px 36px;
    border-radius: 14px;
    border: none;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: #fff;
    background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 60%, #5b21b6 100%);
    box-shadow:
      0 0 0 1px rgba(139,92,246,0.3),
      0 8px 32px rgba(99, 62, 210, 0.35),
      0 2px 8px rgba(0,0,0,0.3);
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  }

  .booking-btn:hover {
    transform: translateY(-2px);
    background: linear-gradient(135deg, #9f75f7 0%, #7c3aed 60%, #6d28d9 100%);
    box-shadow:
      0 0 0 1px rgba(139,92,246,0.4),
      0 12px 40px rgba(99, 62, 210, 0.5),
      0 4px 12px rgba(0,0,0,0.3);
  }

  .booking-btn:active {
    transform: translateY(0px);
  }

  .booking-btn svg {
    transition: transform 0.2s ease;
  }

  .booking-btn:hover svg {
    transform: translate(2px, -2px);
  }

  /* Trust nudge below button */
  .booking-trust {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    margin-top: 28px;
  }

  .booking-trust-item {
    display: flex;
    align-items: center;
    gap: 6px;
    color: rgba(255,255,255,0.3);
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0.02em;
  }

  .booking-trust-item svg {
    opacity: 0.5;
  }

  .booking-trust-sep {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: rgba(255,255,255,0.15);
  }

  /* Decorative corner flourish */
  .booking-corner {
    position: absolute;
    z-index: 0;
    opacity: 0.06;
  }

  .booking-corner-tl {
    top: 0; left: 0;
    width: 280px; height: 280px;
    border-right: 1px solid #8b5cf6;
    border-bottom: 1px solid #8b5cf6;
    border-radius: 0 0 100% 0;
    transform: translate(-50%, -50%);
  }

  .booking-corner-br {
    bottom: 0; right: 0;
    width: 200px; height: 200px;
    border-left: 1px solid #c9a84c;
    border-top: 1px solid #c9a84c;
    border-radius: 100% 0 0 0;
    transform: translate(50%, 50%);
  }
`;

export default function BookingSection() {
  const FORM_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLSexSEz3KuDMYRFUMEic6X6B7sVSW5MhL2L__-OzI0-_AHvPKA/viewform?usp=header";

  return (
    <>
      <style>{styles}</style>
      <section id="booking" className="booking-section">
        {/* Corner flourishes */}
        <div className="booking-corner booking-corner-tl" />
        <div className="booking-corner booking-corner-br" />

        <div className="booking-inner">
          {/* Pill badge */}
          <div>
            <span className="booking-pill">
              <span className="booking-pill-dot" />
              Reserve Your Date
            </span>
          </div>

          {/* Section header — pass through your existing component */}
          <SectionHeader
            title="Book a Session"
            light
          />

          <div className="booking-divider" />

          <p className="booking-sub">
            Secure your spot in just a few clicks.<br />
            Fill out the registration form and we'll confirm your session shortly.
          </p>

          {/* CTA */}
          <button
            className="booking-btn"
            onClick={() => window.open(FORM_URL, "_blank")}
            aria-label="Open registration form in a new tab"
          >
            Open Registration Form
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M3 13L13 3M13 3H7M13 3V9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Trust signals */}
          <div className="booking-trust">
            <span className="booking-trust-item">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M8 1L9.8 5.4L14.5 5.8L11.1 8.8L12.2 13.4L8 10.9L3.8 13.4L4.9 8.8L1.5 5.8L6.2 5.4L8 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              Free to register
            </span>
            <span className="booking-trust-sep" />
            <span className="booking-trust-item">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="2" y="5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M5 5V4a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Secure form
            </span>
            <span className="booking-trust-sep" />
            <span className="booking-trust-item">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 5v3.5l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Confirmed within 24h
            </span>
          </div>
        </div>
      </section>
    </>
  );
}