import type { Metadata } from "next";
import Image from "next/image";
import { whereWeWork } from "@/content/site";

export const metadata: Metadata = {
  title: whereWeWork.seoTitle,
  description: whereWeWork.seoDescription,
};

export default function WhereWeWorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap reveal">
          <p className="kicker">{whereWeWork.hero.kicker}</p>
          <h1>{whereWeWork.hero.title}</h1>
          <p>{whereWeWork.hero.body}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {whereWeWork.places.map((place) => (
            <article className="place" key={place.slug} id={place.slug}>
              <figure className="photo">
                <Image
                  src={place.image}
                  alt={place.alt}
                  width={1400}
                  height={900}
                  style={{ width: "100%", height: "auto" }}
                />
                <figcaption>Placeholder photography until CGA supplies neighborhood images.</figcaption>
              </figure>
              <div className="place-copy">
                <p className={`status ${place.statusTone}`}>
                  <i />
                  {place.status}
                </p>
                <h2>{place.name}</h2>
                <p className="lede">{place.lede}</p>
                <div className="prose">
                  {place.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
