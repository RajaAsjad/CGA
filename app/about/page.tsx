import type { Metadata } from "next";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: about.seoTitle,
  description: about.seoDescription,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap reveal">
          <p className="kicker">{about.hero.kicker}</p>
          <h1>{about.hero.title}</h1>
          <p>{about.hero.body}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>{about.who.title}</h2>
          <div className="prose" style={{ marginTop: 16 }}>
            {about.who.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="section-head">
            <h2>{about.structure.title}</h2>
            <p>{about.structure.body}</p>
          </div>
          <div className="values">
            {about.structure.values.map((v) => (
              <span className="value" key={v}>
                {v}
              </span>
            ))}
          </div>
          <div className="stat-row">
            <div>
              <h3>Vision</h3>
              <p>{about.structure.vision}</p>
            </div>
            <div>
              <h3>Mission</h3>
              <p>{about.structure.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{about.partners.title}</h2>
            <p>{about.partners.intro}</p>
          </div>
          <div className="partners">
            {about.partners.list.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
