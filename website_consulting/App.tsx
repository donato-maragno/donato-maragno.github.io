import React, { useEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Orbit from "./pages/Orbit";
import Service from "./pages/Service";
import { services } from "./data/services";
import "./index.css";

function Site() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section)
      section.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    else window.scrollTo({ top: 0, behavior: "instant" });
    const title = document.querySelector("main h1")?.textContent?.trim();
    document.title =
      pathname === "/"
        ? "Dr. Donato Maragno | Operations research consulting"
        : title + " | Dr. Donato Maragno";
  }, [pathname, hash, key]);

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products/orbit" element={<Orbit />} />
          {services.map((service) => (
            <Route
              key={service.id}
              path={"/" + service.id}
              element={<Service service={service} />}
            />
          ))}
          {services.map((service) => (
            <Route
              key={service.id}
              path={"/case/" + service.caseId}
              element={<Service service={service} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <Site />
      </HashRouter>
    </MotionConfig>
  );
}
