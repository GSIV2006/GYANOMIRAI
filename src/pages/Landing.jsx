import { Link } from "react-router-dom";
import { Compass, ChartNoAxesCombined, Route, BookOpen } from "lucide-react";
export default function Landing() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">KNOWLEDGE SHAPING THE FUTURE</p>
          <h1>
            Your future,
            <br />
            <em>thoughtfully</em>
            <br />
            built.
          </h1>
          <p className="lede">
            You don’t need to have it all figured out.
            <br />
            Find your direction. Understand your skills.
            <br />
            Build a path that’s yours.
          </p>
          <div className="actions">
            <Link className="button" to="/signup">
              Build my roadmap
            </Link>
            <Link className="button secondary" to="/careers">
              Explore careers
            </Link>
          </div>
          <p className="small">
            18 career paths · Transparent guidance · Your pace
          </p>
        </div>
        <div
          className="orb-scene"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--rx",
              `${(e.clientY - r.top - r.height / 2) / 30}deg`,
            );
            e.currentTarget.style.setProperty(
              "--ry",
              `${(e.clientX - r.left - r.width / 2) / 30}deg`,
            );
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.setProperty("--rx", "0deg");
            e.currentTarget.style.setProperty("--ry", "0deg");
          }}
        >
          <div className="orb">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="orb-caption">
            A world of possibilities.
            <br />
            <strong>One thoughtful next step.</strong>
          </span>
        </div>
      </section>
      <section className="landing-bottom">
        <p className="eyebrow">CLARITY STARTS HERE</p>
        <h2>
          From “what’s next?”
          <br />
          to a plan you can follow.
        </h2>
        <div className="grid four">
          {[
            [
              Compass,
              "Discover your direction",
              "Explore careers across technology, design, business and research.",
            ],
            [
              ChartNoAxesCombined,
              "See where you stand",
              "Understand the skills you have and the ones to develop.",
            ],
            [
              Route,
              "Make a thoughtful plan",
              "Get a prerequisite-aware roadmap around your weekly availability.",
            ],
            [
              BookOpen,
              "Learn with intention",
              "Find free learning materials and make progress through real projects.",
            ],
          ].map(([Icon, t, d]) => (
            <article key={t}>
              <Icon />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
        <p className="method-note">
          Built on transparent rules, not a hidden prediction model. Your
          self-assessment is a starting point, never a measure of your
          potential.
        </p>
      </section>
    </>
  );
}
