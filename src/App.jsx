import { useEffect, useState } from "react";

import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import PageTransition from "./components/layout/PageTransition";
import useScrollY from "./hooks/useScrollY";
import HomePage from "./components/home/HomePage";

import ServicesSection from "./components/services/ServicesSection";
// import GallerySection from "./components/gallery/GallerySection";
import BookingSection from "./components/booking/BookingSection";
import AboutSection from "./components/about/AboutSection";
import ContactSection from "./components/contact/ContactSection";

import InstantBookingModal from "./components/booking/InstantBookingModal";

import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";

export default function App() {
  const [section, setSection] = useState("home");
  const [adminMode, setAdminMode] = useState(false);
  const [bookingService, setBookingService] = useState(null);
  const scrollY = useScrollY();
 
  const renderSection = () => {
    if (adminMode) return <AdminDashboard />;
    switch (section) {
      case "home": return <HomePage setSection={setSection} setBookingService={setBookingService} />;
      case "services": return <ServicesSection setSection={setSection} setBookingService={setBookingService} />;
      // case "gallery": return <GallerySection />;
      case "booking": return <BookingSection preService={bookingService} />;
      case "about": return <AboutSection />; 
      case "contact": return <ContactSection />;
      case "dashboard": return <CustomerDashboard />;
      default: return <HomePage setSection={setSection} setBookingService={setBookingService} />;
    }
  };
 
  return (
    <div style={{ fontFamily: "'Playfair Display', Georgia, serif", background: "#04000e", color: "#fff", minHeight: "100vh", width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet" />
      <Nav active={section} setSection={setSection} scrollY={scrollY} adminMode={adminMode} setAdminMode={setAdminMode} />
      <PageTransition currentKey={`${adminMode ? 'admin:' : ''}${section}`}>
        {renderSection()}
      </PageTransition>
      {!adminMode && <Footer setSection={setSection} />}
    </div>
  );
}