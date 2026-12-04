"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./FromYouSection.module.css";
import { usePageScrollLock } from "../usePageScrollLock";

const emailComposeUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=fainavalentine@gmail.com";

const submissions = [
  {
    src: "/images/from-you/from-you-1.jpg",
    width: 842,
    height: 1200,
    alt: "Fan art — CHOMP graffiti portrait by black_dust6",
  },
  {
    src: "/images/from-you/from-you-8.jpg",
    width: 1179,
    height: 1324,
    alt: "Fan sketch portrait of Faina Valentine by Fenrir",
  },
  {
    src: "/images/from-you/from-you-2.jpg",
    width: 1200,
    height: 1200,
    alt: "Fan sketch of the Chomp Chomp crew by Shery",
  },
  {
    src: "/images/from-you/from-you-4.jpg",
    width: 1170,
    height: 1031,
    alt: "Chibi comic — Snack time, husband!",
  },
  {
    src: "/images/from-you/from-you-3.jpg",
    width: 900,
    height: 1200,
    alt: "Fan portrait sketch by Sheryl",
  },
  {
    src: "/images/from-you/from-you-5.jpg",
    width: 1200,
    height: 1200,
    alt: "Chibi sticker — snack break",
  },
  {
    src: "/images/from-you/from-you-6.jpg",
    width: 908,
    height: 1200,
    alt: "Fan art portrait by art.of.fenrir",
  },
  {
    src: "/images/from-you/from-you-7.jpg",
    width: 1133,
    height: 1200,
    alt: "Meme — snack time chase",
  },
];

export function FromYouSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const galleryRef = useRef<HTMLUListElement>(null);

  usePageScrollLock(activeIndex !== null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  const scrollGallery = (direction: 1 | -1) => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    gallery.scrollBy({ left: direction * gallery.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className={styles.section} id="finds" aria-labelledby="from-you-title">
      <div className={`container ${styles.card}`}>
        <div className={styles.heading}>
          <h2 className={styles.title} id="from-you-title">
            <span aria-hidden="true">&hearts;</span>
            <span>From You</span>
          </h2>
          <p className={styles.subtitle}>
            <span aria-hidden="true">&hearts;</span>
            <span>Your fanarts, messages &amp; cute moments</span>
          </p>
        </div>

        <div className={styles.galleryWrap}>
          <button
            type="button"
            className={`${styles.galleryArrow} ${styles.galleryArrowLeft}`}
            onClick={() => scrollGallery(-1)}
            aria-label="Scroll gallery left"
          >
            ‹
          </button>

          <ul className={styles.gallery} ref={galleryRef}>
            {submissions.map((item, index) => (
              <li key={item.src} className={styles.polaroidItem}>
                <button
                  type="button"
                  className={styles.polaroid}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.tape} aria-hidden="true" />
                  <span className={styles.photo}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className={`${styles.galleryArrow} ${styles.galleryArrowRight}`}
            onClick={() => scrollGallery(1)}
            aria-label="Scroll gallery right"
          >
            ›
          </button>
        </div>

        <a
          className={styles.sendButton}
          href={emailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Send me yours</span>
          <span aria-hidden="true">&hearts;</span>
        </a>
      </div>

      {activeIndex !== null && (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={submissions[activeIndex].alt}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setActiveIndex(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <Image
              className={styles.lightboxPhoto}
              src={submissions[activeIndex].src}
              alt={submissions[activeIndex].alt}
              width={submissions[activeIndex].width}
              height={submissions[activeIndex].height}
            />
          </div>
        </div>
      )}
    </section>
  );
}
