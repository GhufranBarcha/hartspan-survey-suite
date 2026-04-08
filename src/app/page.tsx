import Link from "next/link";

import { listSurveys } from "@/lib/surveys";

export default function Home() {
  const surveys = listSurveys();

  return (
    <main className="home-page">
      <section className="home-hero">
        <p className="eyebrow">Hartspan Survey System</p>
        <h1>Client-ready forms with matching brand tone and webhook delivery.</h1>
        <p>
          Each form recreates the original Zigpoll flow, including required fields,
          branching behavior, and completion screens.
        </p>
      </section>

      <section className="survey-grid" aria-label="Survey links">
        {surveys.map((survey) => (
          <article key={survey.slug} className="survey-card">
            <p className="survey-card__tag">{survey.theme.accentLabel}</p>
            <h2>{survey.title}</h2>
            <p>{survey.theme.panelSubtitle}</p>
            <Link href={`/survey/${survey.slug}`} className="survey-card__cta">
              Open form →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
