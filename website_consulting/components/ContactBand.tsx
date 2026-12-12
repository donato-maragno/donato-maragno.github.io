import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export default function ContactBand() {
  return (
    <section className="contact-band">
      <div className="wrap band-inner">
        <h2>Have a planning problem?</h2>
        <Link to="/contact" className="button primary">
          Get in touch <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
