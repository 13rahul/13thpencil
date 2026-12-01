import type { SiteSettings } from "@/lib/types";
import { Lockup } from "./Lockup";
import { AboutNavItem } from "./AboutNavItem";
import { AboutMobileGroup } from "./AboutMobileGroup";

const WA_HREF =
  "https://wa.me/910000000000?text=Hi%2013th%20Pencil%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.";
const BOOKING_HREF = "https://cal.com/13thpencil-placeholder/20min";

const capabilityLinks: { href: string; label: string; all?: boolean }[] = [
  { href: "/capabilities/brand-and-strategy", label: "Brand & Strategy" },
  { href: "/capabilities/creative-studio", label: "Creative Studio" },
  { href: "/capabilities/ai-and-innovation", label: "AI & Innovation" },
  { href: "/capabilities/experiences", label: "Experiences" },
  { href: "/capabilities", label: "All capabilities", all: true },
];

const industryLinks = [
  { href: "/industries/healthcare-clinics", label: "Clinics & Healthcare" },
  { href: "/industries/d2c-consumer-brands", label: "D2C & Consumer Brands" },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17 0 .39-.06.61.47.24.56.79 1.92.86 2.06.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34z" />
    </svg>
  );
}

function BookingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <canvas className="trail" id="trail" aria-hidden="true" />
      <div className="cursor" id="cursor" aria-hidden="true" />
      <div className="rail" aria-hidden="true">
        <span className="rail__fill" id="railFill" />
        <span className="rail__tip" id="railTip" />
      </div>

      <header className="site-header" id="siteHeader">
        <a className="site-header__logo" href="/" aria-label="13th Pencil, home">
          <Lockup />
        </a>
        <div className="site-header__right">
          <nav className="site-header__links" aria-label="Primary">
            <div className="site-header__item" data-nav-drop>
              <button
                type="button"
                className="site-header__about"
                aria-expanded="false"
                aria-haspopup="true"
                aria-controls="capDrop"
              >
                Capabilities
              </button>
              <div className="site-header__drop" id="capDrop">
                <div className="site-header__drop-in" role="menu">
                  {capabilityLinks.map((item) => (
                    <a
                      key={item.href}
                      role="menuitem"
                      href={item.href}
                      className={item.all ? "site-header__drop-all" : undefined}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="site-header__item" data-nav-drop>
              <button
                type="button"
                className="site-header__about"
                aria-expanded="false"
                aria-haspopup="true"
                aria-controls="indDrop"
              >
                Industries
              </button>
              <div className="site-header__drop" id="indDrop">
                <div className="site-header__drop-in" role="menu">
                  {industryLinks.map((item) => (
                    <a key={item.href} role="menuitem" href={item.href}>
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <a href="/work">Work</a>
            <AboutNavItem />
            <a href="/insights">Insights</a>
            <a href="/contact">Contact</a>
          </nav>
          <a
            className="site-header__wa"
            href={WA_HREF}
            target="_blank"
            rel="noopener"
            aria-label="Message us on WhatsApp"
            data-placeholder="whatsapp"
            data-loc="header"
          >
            <WhatsAppIcon />
          </a>
          <a className="site-header__cta" href="/contact#start">
            {settings.ctaLabel}
          </a>
          <button
            className="site-header__burger"
            id="siteBurger"
            aria-expanded="false"
            aria-controls="siteMenu"
            aria-label="Open menu"
          >
            <span />
          </button>
        </div>
      </header>

      <div className="site-menu" id="siteMenu">
        <div className="site-menu__about" data-nav-fold>
          <button
            type="button"
            className="site-menu__about-btn"
            aria-expanded="false"
            aria-controls="siteCapList"
          >
            Capabilities
            <span className="site-menu__about-caret" aria-hidden="true" />
          </button>
          <div className="site-menu__about-list" id="siteCapList">
            {capabilityLinks.map((item) => (
              <a key={item.href} className="site-menu__sub" href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="site-menu__about" data-nav-fold>
          <button
            type="button"
            className="site-menu__about-btn"
            aria-expanded="false"
            aria-controls="siteIndList"
          >
            Industries
            <span className="site-menu__about-caret" aria-hidden="true" />
          </button>
          <div className="site-menu__about-list" id="siteIndList">
            {industryLinks.map((item) => (
              <a key={item.href} className="site-menu__sub" href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <a href="/work">Work</a>
        <AboutMobileGroup />
        <a href="/insights">Insights</a>
        <a href="/contact">Contact</a>
        <a className="site-menu__cta" href="/contact#start">
          {settings.ctaLabel}
        </a>
        <div className="site-menu__alt">
          <a href={WA_HREF} target="_blank" rel="noopener" data-placeholder="whatsapp" data-loc="menu">
            <WhatsAppIcon />
            <span>WhatsApp us</span>
          </a>
          <a href={BOOKING_HREF} target="_blank" rel="noopener" data-placeholder="booking" data-loc="menu">
            <BookingIcon />
            <span>Book a call</span>
          </a>
        </div>
        <p className="site-menu__meta">
          <a href={`mailto:${settings.primaryEmail}`}>{settings.primaryEmail}</a>
        </p>
        <p className="site-menu__desc">{settings.menuDesc}</p>
      </div>

      <a
        className="wa-fab"
        href={WA_HREF}
        target="_blank"
        rel="noopener"
        aria-label="Message us on WhatsApp"
        data-placeholder="whatsapp"
        data-loc="float"
      >
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
