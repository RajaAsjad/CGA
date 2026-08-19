import Link from "next/link";
import Logo from "./Logo";
import EmailLink from "./EmailLink";
import { footer, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" aria-label="Common Good Alliance home">
              <Logo variant="white" />
            </Link>
            <p>{footer.blurb}</p>
          </div>
          <div>
            <h2>Pages</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/#contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Write to us</h2>
            <p>
              Cincinnati, Ohio
              <br />
              <EmailLink />
            </p>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Common Good Alliance</span>
          <span>A CGA site. NEWW Street is one offering within CGA.</span>
        </div>
      </div>
    </footer>
  );
}
