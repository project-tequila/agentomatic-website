import Link from "next/link";

import { HomeLogoLink } from "@/components/site/home-logo-link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <HomeLogoLink className="site-footer__brand">
          <span className="grid size-5 place-items-center rounded-full border border-white/20 bg-white/5">
            <span className="size-1.5 rounded-full bg-white/80" aria-hidden />
          </span>
          agentomatic
        </HomeLogoLink>

        <nav className="site-footer__nav" aria-label="Footer">
          <Link className="site-footer__link" href="/about">
            about
          </Link>
          <Link className="site-footer__link" href="/solutions">
            solutions
          </Link>
          <Link className="site-footer__link" href="/industries">
            industries
          </Link>
          <Link className="site-footer__link" href="/pricing">
            pricing
          </Link>
          <Link className="site-footer__link" href="/best-ai-answering-service">
            AI answering service
          </Link>
          <Link className="site-footer__link" href="/multilingual-answering-service">
            multilingual
          </Link>
          <Link className="site-footer__link" href="/white-label">
            white label
          </Link>
          <Link className="site-footer__link" href="/blog">
            blog
          </Link>
          <Link className="site-footer__link" href="/contact">
            contact us
          </Link>
          <Link className="site-footer__link" href="/privacy">
            privacy
          </Link>
          <Link className="site-footer__link" href="/terms">
            terms
          </Link>
          <Link className="site-footer__link" href="/editorial-policy">
            Editorial policy
          </Link>
        </nav>

        <p className="site-footer__copy">© {year} agentomatic labs</p>
      </div>
    </footer>
  );
}
