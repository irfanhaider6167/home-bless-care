import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { BUSINESS_INFO } from "./data/servicesData";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import AboutPage from "./pages/AboutPage";
import AreasPage from "./pages/AreasPage";
import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const handleOpenWhatsApp = (message) => {
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
        <Navbar onOpenWhatsApp={handleOpenWhatsApp} />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenWhatsApp={handleOpenWhatsApp} />}
            />
            <Route
              path="/services"
              element={<ServicesPage onOpenWhatsApp={handleOpenWhatsApp} />}
            />
            <Route
              path="/service/:slug"
              element={
                <ServiceDetailPage onOpenWhatsApp={handleOpenWhatsApp} />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenWhatsApp={handleOpenWhatsApp} />}
            />
            <Route
              path="/areas"
              element={<AreasPage onOpenWhatsApp={handleOpenWhatsApp} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenWhatsApp={handleOpenWhatsApp} />}
            />
          </Routes>
        </main>
        <Footer onOpenWhatsApp={handleOpenWhatsApp} />
      </div>
    </BrowserRouter>
  );
}
