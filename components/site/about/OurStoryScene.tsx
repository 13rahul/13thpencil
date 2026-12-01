"use client";

import { useEffect, useRef, useState } from "react";
import type { AboutOurStoryContent, SiteSettings } from "@/lib/types";
import { SiteFooter } from "../SiteFooter";
import { AboutPager } from "./AboutPager";
import { AboutSubnav } from "./AboutSubnav";
import { nextAboutLink } from "./about-links";
export function OurStoryScene({
  settings,
  page,
}: {
  settings: SiteSettings;
  page: AboutOurStoryContent;
}) {
  const [lit, setLit] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [filmReady, setFilmReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setLit(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let idleId = 0;
    let timeoutId = 0;
    if (reduce) return;
    const arm = () => setFilmReady(true);
    if (typeof requestIdleCallback === "function") {
      idleId = requestIdleCallback(arm, { timeout: 1400 });
    } else {
      timeoutId = window.setTimeout(arm, 400);
    }
    return () => {
      if (idleId && typeof cancelIdleCallback === "function") cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!filmReady) return;
    const video = videoRef.current;
    if (!video) return;
    video.load();
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [filmReady]);

  function toggleFilm() {
    const video = videoRef.current;
    if (!video) return;
    if (!filmReady) {
      setFilmReady(true);
      return;
    }
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  const mail = `mailto:${settings.primaryEmail}?subject=${encodeURIComponent("Project enquiry — 13th Pencil")}`;

  return (
    <main className="about about-story" id="top">
      <section className={`filmhero panel panel--ink${lit ? " lit" : ""}`} id="hero">
        <div className="filmhero__media">
          <img
            className="filmhero__poster"
            src="/assets/video/poster.webp"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
          />
          <video
            ref={videoRef}
            id="heroVid"
            playsInline
            muted
            loop
            preload="none"
            poster="/assets/video/poster.webp"
            width={1600}
            height={900}
            aria-label={page.videoAriaLabel}
          >
            {filmReady ? (
              <>
                <source src="/assets/video/13thpencil-film.mp4" type="video/mp4" />
                <source src="/assets/video/13thpencil-film.webm" type="video/webm" />
              </>
            ) : null}
          </video>
        </div>
        <div className="filmhero__scrim" aria-hidden="true" />
        <div className="filmhero__vig" aria-hidden="true" />
        <div className="wrap filmhero__in">
          <p className="eyebrow filmhero__eb">
            <a href="/about/our-story">About</a>
            <span aria-hidden="true">/</span>
            <b>{page.crumbLabel}</b>
          </p>
          <h1>
            <span className="ln">
              <span>{page.heroLine1}</span>
            </span>
            <span className="ln">
              <span>{page.heroLine2}</span>
            </span>
          </h1>
          <p className="filmhero__sub">{page.heroSub}</p>
        </div>
        <button className="vidbtn" type="button" aria-pressed={playing} onClick={toggleFilm}>
          <span aria-hidden="true">{playing ? "❙❙" : "▶"}</span>
          <span>{playing ? "Pause film" : "Play film"}</span>
        </button>
      </section>

      <AboutSubnav current="/about/our-story" />

      <section className="about-cta panel panel--ink" id="start" style={{ paddingTop: "clamp(20px,4vh,54px)" }}>
        <div className="wrap">
          <AboutPager flush {...nextAboutLink("/about/our-story")} />
          <h2 style={{ marginTop: "clamp(46px,7vh,90px)" }}>{page.ctaHeading}</h2>
          <div className="cta-row">
            <a className="btn" href="/start-a-project">
              {settings.ctaLabel}
            </a>
            <a className="big-link" href={mail}>
              {settings.primaryEmail}
            </a>
          </div>
          <SiteFooter settings={settings} />
        </div>
      </section>
    </main>
  );
}
