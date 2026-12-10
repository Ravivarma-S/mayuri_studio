import { useState } from "react";

import SectionHeader from "../common/SectionHeader";
import ServiceCard from "./ServiceCard";

import { SERVICES } from "../../data/services";

export default function ServicesSection({
  setSection,
  setBookingService,
}) {
  const [filter, setFilter] = useState("all");

  const cats = [
    "all",
    "event",
    "portrait",
    "print",
    "gifts",
  ];

  const normalizedFilter = filter.toLowerCase();

  const filtered =
    normalizedFilter === "all"
      ? SERVICES
      : SERVICES.filter((s) => (s.category || "").toLowerCase() === normalizedFilter);

  return (
    <section
      id="services"
      style={{
        padding: "100px clamp(20px,5vw,60px)",
        backgroundColor: "#03000d",
  backgroundImage: `
    radial-gradient(ellipse 70% 60% at 10% 20%, rgba(105,56,239,0.55) 0%, transparent 55%),
    radial-gradient(ellipse 50% 50% at 85% 15%, rgba(0,210,180,0.3) 0%, transparent 45%),
    radial-gradient(ellipse 60% 50% at 50% 85%, rgba(220,80,220,0.25) 0%, transparent 50%),
    radial-gradient(ellipse 40% 40% at 80% 80%, rgba(30,80,240,0.2) 0%, transparent 40%)
  `,
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <SectionHeader
          eyebrow="What We Offer"
          title={"Our Services"}
          sub="From intimate portraits to grand wedding productions — every service crafted with passion and precision."
          light
        />

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            marginBottom: 56,
            flexWrap: "wrap",
          }}
        >
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{
                background:
                  filter === c
                    ? "#c9a84c"
                    : "transparent",
                border:
                  "1px solid " +
                  (filter === c
                    ? "#c9a84c"
                    : "rgba(255,255,255,0.2)"),
                color:
                  filter === c
                    ? "#0a0414"
                    : "rgba(255,255,255,0.6)",
                padding: "8px 24px",
                fontSize: 12,
                letterSpacing: 2,
                cursor: "pointer",
                borderRadius: 2,
                textTransform: "uppercase",
                fontWeight: 700,
                transition: "all 0.2s",
              }}
            >
              {c === "all"
                ? "All Services"
                : c.charAt(0).toUpperCase() +
                  c.slice(1)}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {filtered.map((s) => (
            <ServiceCard
              key={s.id}
              s={s}
              onBook={(sv) => {
                setBookingService(sv);
                setSection("booking");
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}