import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ServiceInfo } from "../data/services";
import Reveal from "../components/Reveal";
export default function Service({ service }: { service: ServiceInfo }) {
  return (
    <div key={service.id}>
      <section className="inner-hero">
        <div className="wrap detail-grid">
          <div>
            <Link to="/#services" className="back">
              <ArrowLeft size={15} /> All services
            </Link>
            <p className="kicker">
              <i /> Consulting services
            </p>
            <h1>
              {service.title}
              <span>.</span>
            </h1>
            <p className="lead">{service.description}</p>
            <Link
              to={"/contact?topic=" + encodeURIComponent(service.title)}
              className="button primary"
            >
              Discuss a project <ArrowUpRight size={17} />
            </Link>
          </div>
          <video
            className="detail-photo"
            aria-label={service.title + " illustration"}
            controls
            playsInline
            muted
            preload="none"
            poster={"/images/" + service.image}
            src={"/videos/" + service.video}
          />
        </div>
      </section>
      <section className="paper section">
        <div className="wrap approach-grid">
          <div>
            <p className="kicker">
              <i /> Example planning question
            </p>
            <h2>{service.question}</h2>
          </div>
          <Reveal>
            <h3>What goes into the model</h3>
            <ul className="input-list">
              {service.inputs.map((input) => (
                <li key={input}>{input}</li>
              ))}
            </ul>
            <h3>How to test a plan</h3>
            <p>{service.comparison}</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
