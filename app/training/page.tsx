import type { Metadata } from "next";
import { Suspense } from "react";
import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import LumaCalendar from "@/components/LumaCalendar";
import { training } from "@/content/site";

export const metadata: Metadata = {
  title: training.seoTitle,
  description: training.seoDescription,
};

export default function TrainingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap reveal">
          <p className="kicker">{training.hero.kicker}</p>
          <h1>{training.hero.title}</h1>
          <p>{training.hero.body}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="kicker kicker-navy">{training.scheduled.kicker}</p>
            <h2>{training.scheduled.title}</h2>
            <p>{training.scheduled.body}</p>
            <p className="note">{training.scheduled.note}</p>
          </div>
          <div className="workshop-callout reveal">
            <h3>{training.scheduled.workshop.name}</h3>
            <p className="meta">{training.scheduled.workshop.meta}</p>
            <p>{training.scheduled.workshop.text}</p>
          </div>
          <div style={{ marginTop: 40 }}>
            <LumaCalendar />
            <p className="note">
              If the calendar does not appear,{" "}
              <a href="https://lu.ma/cgacincy" style={{ borderBottom: "1px solid currentColor" }}>
                open it on Luma
              </a>
              . Registration and any payment complete there.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-cream" id="forthcoming">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="kicker kicker-navy">{training.forthcoming.kicker}</p>
            <h2>{training.forthcoming.title}</h2>
            <p>{training.forthcoming.body}</p>
          </div>
          {training.forthcoming.items.map((item) => (
            <article className="forthcoming-card reveal" key={item.name}>
              <p className="status">{item.status}</p>
              <h3>{item.name}</h3>
              <p style={{ marginTop: 8 }}>{item.text}</p>
            </article>
          ))}
          <p style={{ marginTop: 28 }}>{training.forthcoming.ctaNote}</p>
          <div style={{ marginTop: 20 }}>
            <Button href="#contact" variant="secondary">
              {training.forthcoming.cta}
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Suspense fallback={null}>
            <ContactForm preset="training" />
          </Suspense>
        </div>
      </section>
    </>
  );
}
