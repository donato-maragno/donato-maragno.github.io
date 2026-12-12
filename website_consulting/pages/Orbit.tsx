import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
const views = [
  [
    "Network",
    "Map the locations in a supply chain and the links between them.",
    "network",
  ],
  [
    "Forecast",
    "Inspect demand over time and compare the forecast with past observations.",
    "forecast",
  ],
  [
    "Inventory policy",
    "Compare how different reorder settings affect stock over time.",
    "optimization",
  ],
];
export default function Orbit() {
  const [index, setIndex] = useState(0);
  const [title, description, file] = views[index];
  return (
    <>
      <section className="inner-hero compact">
        <div className="wrap">
          <p className="kicker">
            <i /> Inventory planning software
          </p>
          <h1>
            Orbit<span>.</span>
          </h1>
          <p className="lead">
            Map a supply network, forecast demand and compare inventory policies
            in one place.
          </p>
          <Link to="/contact?topic=Orbit" className="button primary">
            Ask about Orbit <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <h2>
            Inside Orbit<span>.</span>
          </h2>
          <div
            className="view-tabs"
            role="group"
            aria-label="Select a product view"
          >
            {views.map(([name], i) => (
              <button
                key={name}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
              >
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p>{description}</p>
            <a
              className="screenshot"
              href={"/images/" + file + ".png"}
              aria-label={"Open full-size " + title + " screenshot"}
            >
              <img
                alt={title + " screen in Orbit"}
                src={"/images/" + file + ".png"}
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
