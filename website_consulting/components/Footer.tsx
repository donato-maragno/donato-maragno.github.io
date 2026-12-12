import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { profiles } from "../data/services";
import { Mark } from "./Navbar";
export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <Link className="brand" to="/">
          <Mark />
          Dr. Donato Maragno
        </Link>
        <div className="footer-links">
          <a href={profiles.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
          <a href={profiles.github}>
            GitHub <ArrowUpRight />
          </a>
          <a href={profiles.scholar}>
            Scholar <ArrowUpRight />
          </a>
        </div>
      </div>
    </footer>
  );
}
