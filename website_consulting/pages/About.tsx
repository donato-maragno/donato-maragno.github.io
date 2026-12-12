import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { profiles } from "../data/services";
import ContactBand from "../components/ContactBand";
export default function About() {
  return (
    <>
      <section className="inner-hero about-hero">
        <div className="wrap detail-grid about-grid">
          <div className="about-copy">
            <p className="kicker">
              <i /> About me
            </p>
            <h1>
              Donato
              <br />
              <span className="hero-accent">Maragno.</span>
            </h1>
            <p className="lead">
              I’m a decision scientist at Amazon. My work sits between
              operations research and machine learning.
            </p>
            <p>
              I earned my PhD at the University of Amsterdam, where I studied
              how to build planning models when some of the rules have to be
              learned from data.
            </p>
            <div className="hero-actions">
              <Link className="button primary" to="/contact">
                Get in touch <ArrowUpRight size={17} />
              </Link>
              <a className="text-link" href={profiles.linkedin}>
                LinkedIn profile <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="about-portrait-frame">
            <img
              className="portrait"
              src="/images/aboutme.jpeg"
              alt="Donato Maragno"
            />
          </div>
        </div>
      </section>
      <section className="section about-research">
        <div className="wrap approach-grid">
          <div className="sticky-title">
            <p className="kicker">
              <i /> Research
            </p>
            <h2>
              Selected work<span>.</span>
            </h2>
          </div>
          <div className="reading-list">
            <a href={profiles.university}>
              <div>
                <small>Doctoral dissertation · 2025</small>
                <h3>Optimization with constraint learning</h3>
                <p>
                  Learning planning rules from data, with applications in food
                  aid and radiotherapy.
                </p>
              </div>
              <ArrowUpRight />
            </a>
            <a href="https://github.com/hwiberg/OptiCL">
              <div>
                <small>Open-source software</small>
                <h3>OptiCL</h3>
                <p>
                  A Python package for using learned constraints in optimization
                  models. I developed it with collaborators.
                </p>
              </div>
              <ArrowUpRight />
            </a>
            <a className="text-link" href={profiles.scholar}>
              All publications <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
