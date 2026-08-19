import type { Metadata } from "next";
import { Suspense } from "react";
import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import { neww } from "@/content/site";

export const metadata: Metadata = {
  title: neww.seoTitle,
  description: neww.seoDescription,
};

export default function NewwPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap reveal">
          <p className="kicker">{neww.hero.kicker}</p>
          <h1>{neww.hero.title}</h1>
          <p>{neww.hero.body}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>{neww.what.title}</h2>
          <div className="prose" style={{ marginTop: 16 }}>
            {neww.what.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="section-head">
            <h2>{neww.includes.title}</h2>
          </div>
          <div className="includes">
            {neww.includes.items.map((item) => (
              <article className="include reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>{neww.ends.title}</h2>
          <p className="prose" style={{ marginTop: 16 }}>
            {neww.ends.body}
          </p>
          <p style={{ marginTop: 28 }}>{neww.ctaNote}</p>
          <div style={{ marginTop: 24 }}>
            <Button href="#contact" variant="primary">
              Start a conversation
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <Suspense fallback={null}>
            <ContactForm preset="neww" />
          </Suspense>
        </div>
      </section>
    </>
  );
}
