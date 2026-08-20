import Image from "next/image";
import Button from "./Button";
import { offerings } from "@/content/site";

export default function Offerings({
  heading,
  intro,
}: {
  heading: string;
  intro: string;
  kicker?: string;
}) {
  return (
    <div>
      <div className="section-head">
        <p className="kicker kicker-navy">What we offer</p>
        <h2>{heading}</h2>
        <p>{intro}</p>
      </div>
      <div className="offer-grid">
        {offerings.map((item) => (
          <article className="offer" key={item.id}>
            {"image" in item && item.image ? (
              <figure className="offer-photo">
                <Image src={item.image} alt={item.alt} width={800} height={500} />
              </figure>
            ) : null}
            <p className="offer-index">CGA offering</p>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <div className="offer-actions">
              {item.id === "consulting" ? (
                <Button href={item.ctaHref} variant="primary">
                  {item.cta}
                </Button>
              ) : (
                <Button href={item.ctaHref} variant="secondary">
                  {item.cta}
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
