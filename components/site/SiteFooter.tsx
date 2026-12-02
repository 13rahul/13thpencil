import type { SiteSettings } from "@/lib/types";
import { Lockup } from "./Lockup";

const WA_HREF =
  "https://wa.me/910000000000?text=Hi%2013th%20Pencil%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.";
const BOOKING_HREF = "https://cal.com/13thpencil-placeholder/20min";
const INSTAGRAM_HREF = "https://www.instagram.com/13thpencil/";

const capabilities = [
  { href: "/capabilities/brand-and-strategy", label: "Brand & Strategy" },
  { href: "/capabilities/creative-studio", label: "Creative Studio" },
  { href: "/capabilities/ai-and-innovation", label: "AI & Innovation" },
  { href: "/capabilities/experiences", label: "Experiences" },
  { href: "/capabilities", label: "All capabilities" },
  { href: "/pricing", label: "How we price" },
];

const industries = [
  { href: "/industries/healthcare-clinics", label: "Clinics & Healthcare" },
  { href: "/industries/d2c-consumer-brands", label: "D2C & Consumer Brands" },
];

const markets = [
  { href: "/india", label: "India" },
  { href: "/usa", label: "USA" },
  { href: "/uae", label: "UAE" },
];

const studio = [
  { href: "/work", label: "Work" },
  { href: "/about/our-story", label: "About" },
  { href: "/principle", label: "Principle" },
  { href: "/insights", label: "Insights" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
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

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="sfoot">
      <div className="sfoot__g sfoot__g--5">
        <div className="sfoot__brand">
          <a href="/" aria-label="13th Pencil, home">
            <Lockup />
          </a>
          <p>13th Pencil · A Creative & Innovation Company</p>
          <p>Based in India. Working with brands in India, the USA, the UAE and worldwide.</p>
          <a className="mail" href={`mailto:${settings.primaryEmail}`}>
            {settings.primaryEmail}
          </a>
          <p className="sfoot__alt">
            <a href={WA_HREF} target="_blank" rel="noopener" data-placeholder="whatsapp" data-loc="footer">
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
            <a href={BOOKING_HREF} target="_blank" rel="noopener" data-placeholder="booking" data-loc="footer">
              <BookingIcon />
              <span>Book a call</span>
            </a>
            <a href={INSTAGRAM_HREF} target="_blank" rel="noopener" aria-label="Instagram" data-loc="footer">
              <InstagramIcon />
              <span>Instagram</span>
            </a>
          </p>
        </div>
        <nav aria-label="Capabilities">
          <p className="sfoot__h">Capabilities</p>
          {capabilities.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Industries">
          <p className="sfoot__h">Industries</p>
          {industries.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Markets">
          <p className="sfoot__h">Markets</p>
          {markets.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Studio">
          <p className="sfoot__h">Studio</p>
          {studio.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="sfoot__base">
        <span>{settings.footerLegal || "© 2026 13th Pencil. All rights reserved."}</span>
        <span className="sfoot__legal">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/sitemap.xml">Sitemap</a>
        </span>
        <button id="siteThemeBtn" type="button">
          {settings.invertLabel || "Invert"}
        </button>
      </div>
    </footer>
  );
}
