import React, { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Layers3,
  MoveUpRight,
} from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import FreightFilm from "../components/FreightFilm";
import Reveal from "../components/Reveal";
import ContactBand from "../components/ContactBand";
import { services } from "../data/services";

const steps = [
  [
    "Define the decision",
    "We start with a choice your team makes today. What can change, what is fixed, and how do you judge a good plan?",
  ],
  [
    "Build and test the model",
    "I turn those rules into a model and test it on past orders, routes or schedules. We compare its choices with yours.",
  ],
  [
    "Put it to work",
    "We agree on how planners will use the results, handle exceptions and check that the model still fits the operation.",
  ],
];

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const approach = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: stepProgress } = useScroll({
    target: approach,
    offset: ["start 72%", "end 54%"],
  });
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 38]);
  return (
    <>
      <section className="hero" ref={hero}>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">
              <i /> Operations research consultant
            </p>
            <h1>
              Supply chain
              <br />
              <em>optimization.</em>
            </h1>
            <p className="hero-intro">
              I’m Donato Maragno. I build mathematical models that help teams
              plan delivery routes, manage inventory and schedule production.
            </p>
            <div className="hero-actions">
              <Link className="button primary" to="/#services">
                Explore services <ArrowDown size={17} />
              </Link>
              <Link className="text-link" to="/about">
                About me <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <motion.div className="hero-art" style={{ y: reduced ? 0 : y }}>
            <FreightFilm />
          </motion.div>
        </div>
      </section>
      <section className="services section" id="services">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="kicker">
                <i /> Consulting services
              </p>
              <h2>
                Areas of practice<span>.</span>
              </h2>
            </div>
            <ArrowDownRight className="section-arrow" strokeWidth={1.2} />
          </div>
          <div className="card-grid">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.055}>
                <Link className={"service-card card-" + i} to={"/" + s.id}>
                  <div className="card-image">
                    <img src={"/images/" + s.image} alt="" loading="lazy" />
                    <span className="round-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="card-copy">
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="approach section" id="approach" ref={approach}>
        <div className="wrap approach-grid">
          <div className="sticky-title">
            <p className="kicker">
              <i /> Approach
            </p>
            <h2>
              How I work<span>.</span>
            </h2>
          </div>
          <div className="steps">
            <motion.div
              className="step-progress"
              aria-hidden="true"
              style={{ scaleY: reduced ? 1 : stepProgress }}
            />
            {steps.map(([title, desc], i) => (
              <Reveal key={title}>
                <div className="step">
                  <span className="step-num">0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="orbit-feature section">
        <div className="wrap">
          <Reveal className="orbit-grid">
            <div>
              <p className="kicker">
                <Layers3 size={15} /> Software
              </p>
              <h2>
                Orbit<span>.</span>
              </h2>
              <p className="lead">
                An inventory planning tool for mapping a supply network,
                forecasting demand and comparing reorder policies.
              </p>
              <Link className="text-link" to="/products/orbit">
                Explore Orbit <ArrowRight size={17} />
              </Link>
            </div>
            <Link
              to="/products/orbit"
              className="product-preview"
              aria-label="Explore Orbit inventory planning"
            >
              <img
                src="/images/optimization.png"
                loading="lazy"
                alt="Orbit inventory policy comparison screen"
              />
              <span className="round-arrow">
                <MoveUpRight size={18} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
