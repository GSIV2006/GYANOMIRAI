import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Compass, Bookmark, Check } from "lucide-react";
import { useApp } from "../context/AppContext";
import { analyze } from "../engine/planner";
export function Heading({ eyebrow, title, children }) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="lede">{children}</p>}
    </header>
  );
}
export function Empty({ title, children, to, label }) {
  return (
    <div className="panel empty">
      <Compass size={36} />
      <h2>{title}</h2>
      <p>{children}</p>
      {to && (
        <Link className="button" to={to}>
          {label}
        </Link>
      )}
    </div>
  );
}
export function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">
        <Sparkles size={22} />
      </span>
      GYANOMIRAI<span className="brand-jp">未来</span>
    </Link>
  );
}
export function CareerCard({ career, compare = [], toggleCompare }) {
  const { state, commit, busy, mode } = useApp();
  const nav = useNavigate();
  const saved = state.favorites.includes(career.slug);
  const score = analyze(career, state.skills).score;
  return (
    <article className="career-card">
      <div className="card-top">
        <span className="chip">{career.category}</span>
        <button
          className="icon-button"
          disabled={busy}
          aria-label={`${saved ? "Unsave" : "Save"} ${career.title}`}
          aria-pressed={saved}
          onClick={() =>
            mode
              ? commit(
                  {
                    ...state,
                    favorites: saved
                      ? state.favorites.filter((s) => s !== career.slug)
                      : [...state.favorites, career.slug],
                  },
                  `${saved ? "Unsaved" : "Saved"} ${career.title}`,
                )
              : nav("/signup")
          }
        >
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className={`career-art art-${career.slug}`} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <h2>
        <Link to={`/careers/${career.slug}`}>{career.title}</Link>
      </h2>
      <p>{career.overview}</p>
      <div className="card-bottom">
        <span>
          <b>{score ?? "—"}%</b> skill match
        </span>
        {toggleCompare && (
          <button
            className="text-button"
            aria-pressed={compare.includes(career.slug)}
            onClick={() => toggleCompare(career.slug)}
          >
            {compare.includes(career.slug) ? <Check size={16} /> : null}Compare
          </button>
        )}
      </div>
    </article>
  );
}
export function ResourceCard({ resource }) {
  return (
    <article className="panel resource">
      <span className="eyebrow">{resource.provider}</span>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      <div className="tags">
        <span className="chip">{resource.difficulty}</span>
        <span className="chip">{resource.type}</span>
      </div>
      <p className="small">
        Access checked {resource.verified} · Free learning materials
      </p>
      <a
        className="button secondary"
        href={resource.url}
        target="_blank"
        rel="noreferrer"
      >
        Open resource
      </a>
    </article>
  );
}
