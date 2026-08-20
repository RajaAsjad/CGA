import Image from "next/image";
import { Suspense } from "react";
import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import Offerings from "@/components/Offerings";
import { home } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">{home.hero.kicker}</p>
            <h1>{home.hero.headline}</h1>
            <p>{home.hero.body}</p>
            <Button href={home.hero.ctaHref} variant="on-orange" data-cta="hero-see-offerings">
              {home.hero.cta}
            </Button>
          </div>
          <figure className="hero-photo">
            <Image
              src="/images/site/NewHomeBanner.png"
              alt="A walkable mixed-use neighborhood plaza with people, shops, and planting."
              width={1600}
              height={1000}
              priority
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="reveal">
            <p className="kicker kicker-navy">{home.whatWeDo.kicker}</p>
            <h2>{home.whatWeDo.title}</h2>
            <div className="prose" style={{ marginTop: 20 }}>
              {home.whatWeDo.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <figure className="photo reveal">
            <Image
              src="/images/site/aboutimg1.webp"
              alt="Two people shaking hands in a bright community workspace."
              width={1200}
              height={1500}
              style={{ width: "100%", height: "auto" }}
            />
          </figure>
        </div>
      </section>

      <section className="bleed">
        <figure className="photo">
          <Image
            src="/images/site/aboutwork-img.webp"
            alt="A small group collaborating around a table in a sunlit room."
            width={2000}
            height={900}
            style={{ width: "100%", height: "420px", objectFit: "cover" }}
          />
        </figure>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="kicker kicker-navy">{home.focus.kicker}</p>
            <h2>{home.focus.title}</h2>
            <p>{home.focus.intro}</p>
          </div>
          <div className="focus-list">
            {home.focus.areas.map((area) => (
              <div className="focus-item" key={area.name}>
                <span className="focus-mark" aria-hidden="true" />
                <div>
                  <h3>{area.name}</h3>
                  <p>{area.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="offerings">
        <div className="wrap reveal">
          <Offerings heading={home.offeringsIntro.title} intro={home.offeringsIntro.body} />
        </div>
      </section>

      <section className="section section-navy">
        <div className="wrap">
          <Suspense fallback={null}>
            <ContactForm inverted />
          </Suspense>
        </div>
      </section>
    </>
  );
}
