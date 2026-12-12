import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";
import { profiles } from "../data/services";
import { publications } from "../data/publications";
import PaperThumbnail from "../components/PaperThumbnail";
import ContactBand from "../components/ContactBand";

const years = Array.from(new Set(publications.map((p) => p.year))).sort(
  (a, b) => b - a,
);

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
        <div className="wrap approach-grid about-pub-layout">
          <div className="sticky-title">
            <p className="kicker">
              <i /> Research
            </p>
            <h2>
              Publications<span>.</span>
            </h2>
            <p className="about-research-note">
              Papers, preprints, and software by year. Starred items highlight
              key work.
            </p>
            <a
              className="text-link about-scholar-link"
              href={profiles.scholar}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Scholar <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="pub-years">
            {years.map((year) => {
              const items = publications.filter((p) => p.year === year);
              return (
                <div className="pub-year-group" key={year}>
                  <div className="pub-year-header">
                    <span className="pub-year">{year}</span>
                  </div>
                  <div className="pub-list">
                    {items.map((pub) => (
                      <a
                        key={pub.id}
                        className={
                          pub.featured ? "pub-card pub-card-featured" : "pub-card"
                        }
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <PaperThumbnail id={pub.id} featured={pub.featured} />
                        <div className="pub-body">
                          <div className="pub-meta">
                            <small>{pub.venue}</small>
                            {pub.featured && (
                              <span
                                className="pub-star-badge"
                                aria-label="Relevant featured work"
                              >
                                <Star size={11} fill="currentColor" />{" "}
                                {pub.featuredLabel || "Key work"}
                              </span>
                            )}
                          </div>
                          <h3>{pub.title}</h3>
                          <p>{pub.description}</p>
                        </div>
                        <ArrowUpRight size={18} className="pub-arrow" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
