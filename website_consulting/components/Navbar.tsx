import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function Mark() {
  return <img className="brand-logo" src="/images/logo.png" alt="" />;
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.key]);
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link to="/" className="brand" aria-label="Dr. Donato Maragno, home">
          <Mark />
          Dr. Donato Maragno
        </Link>
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={"nav " + (open ? "open" : "")}
        >
          <Link to="/#services">Services</Link>
          <Link to="/#approach">Approach</Link>
          <Link
            to="/about"
            aria-current={location.pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
        </nav>
        <div className="header-actions">
          <Link className="button header-contact" to="/contact">
            Get in touch <ArrowUpRight size={16} />
          </Link>
          <button
            className="menu-toggle"
            ref={toggle}
            aria-controls="primary-nav"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
