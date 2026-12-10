import Hero from "./Hero";
import ServicesSection from "../services/ServicesSection";
import GallerySection from "../gallery/GallerySection";
import TestimonialsSection from "./TestimonialsSection";
import AboutSection from "../about/AboutSection";
import BookingSection from "../booking/BookingSection";
import ContactSection from "../contact/ContactSection";
import SectionHeader from "../common/SectionHeader";
import { SERVICES } from "../../data/services";
import ServiceCard from "../services/ServiceCard";

export default function HomePage({ setSection, setBookingService }) 
{
  return (
    <>
      <Hero setSection={setSection} />
      {/* featured services strip */}
      <section style={{ padding: "80px clamp(20px,5vw,60px)", background: "#04000e" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeader eyebrow="Featured" title={"Most Requested Services"} sub="Our most loved offerings, handpicked for you." light />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
            {SERVICES.slice(0, 4).map(s => <ServiceCard key={s.id} s={s} onBook={sv => { setBookingService(sv); setSection("booking"); }} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button onClick={() => setSection("services")} style={{ background: "transparent", border: "1px solid rgba(201,168,76,0.5)", color: "#c9a84c", padding: "13px 40px", fontSize: 13, letterSpacing: 2, cursor: "pointer", borderRadius: 2, textTransform: "uppercase", fontWeight: 700 }}>
              View All Services →
            </button>
          </div>
        </div>
      </section>
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}