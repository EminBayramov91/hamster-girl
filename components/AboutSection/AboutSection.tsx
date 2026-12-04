"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./AboutSection.module.css";
import { usePageScrollLock } from "../usePageScrollLock";

const catsInstagramUrl = "https://www.instagram.com/itachi_nyaaa/";
const eminInstagramUrl = "https://www.instagram.com/eminbairamov/";

const characters: Array<{ name: string; image: string; href?: string }> = [
  { name: "Faina", image: "/images/characters/faina.png" },
  { name: "Emin", image: "/images/characters/emin.png", href: eminInstagramUrl },
  { name: "Itachi", image: "/images/characters/itachi.png", href: catsInstagramUrl },
  { name: "Mochi", image: "/images/characters/mochi.png", href: catsInstagramUrl },
];

const outfits = [
  { label: "Outfit 01", image: "/images/outfits/outfit-01.jpg", width: 1067, height: 1600 },
  { label: "Outfit 02", image: "/images/outfits/outfit-02.jpg", width: 1067, height: 1600 },
  { label: "Outfit 03", image: "/images/outfits/outfit-03.jpg", width: 1067, height: 1600 },
  { label: "Outfit 04", image: "/images/outfits/outfit-04.jpg", width: 1067, height: 1600 },
  { label: "Outfit 05", image: "/images/outfits/outfit-05.jpg", width: 1200, height: 1600 },
  { label: "Outfit 06", image: "/images/outfits/outfit-06.jpg", width: 1060, height: 1600 },
  { label: "Outfit 07", image: "/images/outfits/outfit-07.jpg", width: 1067, height: 1600 },
  { label: "Outfit 08", image: "/images/outfits/outfit-08.jpg", width: 1067, height: 1600 },
  { label: "Outfit 09", image: "/images/outfits/outfit-09.jpg", width: 1067, height: 1600 },
  { label: "Outfit 10", image: "/images/outfits/outfit-10.jpg", width: 720, height: 1080 },
  { label: "Outfit 11", image: "/images/outfits/outfit-11.jpg", width: 1067, height: 1600 },
];

function AboutBio() {
  return (
    <>
      <p>
        Hi, I&rsquo;m HamsterGirl 🐹🌸
        <br />
        My real name is Faina Valentine, and I also go by Yukai Yuki.
      </p>

      <p>
        I&rsquo;m a creator, gamer, streamer, professional overthinker, snack
        destroyer, cat-obsessed gremlin, and someone with a chaotic brain that
        refuses to stay in one genre.
      </p>

      <p>
        My world is a mix of games, anime, cats, food, weird humor, real-life
        chaos, and emotional honesty.
        <br />
        I love making people laugh, feel less alone, and think:
        <br />
        &ldquo;Okay, she&rsquo;s insane, but I get her.&rdquo;
      </p>

      <p>
        I&rsquo;m married, and we have two cats - Mochi and Itachi.
        <br />
        They are basically our kids, tiny dictators, and recurring characters
        in my content.
      </p>

      <p>
        I&rsquo;ve loved games and anime since childhood. I started playing
        games when I was three or four, and somehow that turned into a
        lifelong obsession with stories, characters, strange worlds, and
        emotional damage from fictional pixels.
      </p>

      <p>
        I also have a dance background - I graduated from a choreographic
        academy, studied engineering (after that web developer), and now
        I&rsquo;m moving deeper into programming, content creation,
        storytelling, comics, and game ideas.
      </p>

      <p>
        I&rsquo;ve been creating imaginary worlds, stories, characters, and
        even languages since I was a kid.
        <br />
        Now I want to turn that weird little universe into something real:
        videos, comics, games, characters, merch, and the whole HamsterGirl
        world.
      </p>

      <p>
        This place is for everyone who loves cozy chaos, anime energy, cats,
        games, snacks, dark humor, and slightly unhinged but honest people.
      </p>

      <p>
        Welcome to my tiny weird Chompiverse.
        <br />
        Please don&rsquo;t feed the hamster after midnight 🐹🖤
      </p>
    </>
  );
}

export function AboutSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeOutfit, setActiveOutfit] = useState<number | null>(null);
  const galleryRef = useRef<HTMLUListElement>(null);

  usePageScrollLock(modalOpen || activeOutfit !== null);

  useEffect(() => {
    if (!modalOpen && activeOutfit === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setActiveOutfit(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, activeOutfit]);

  const scrollGallery = (direction: 1 | -1) => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    gallery.scrollBy({ left: direction * gallery.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className={`container ${styles.container}`}>
        <div className={styles.card}>
          <div className={styles.aboutRow}>
            <div className={styles.aboutPhotoWrap}>
              <Image
                className={styles.aboutPhoto}
                src="/images/about/about-me-photo-final.png"
                alt="Faina wearing cat-ear headphones, surrounded by cute stickers"
                width={1312}
                height={1199}
              />
            </div>

            <div className={styles.aboutCopy}>
              <h2 className={styles.cardTitle} id="about-title">
                <span aria-hidden="true">&hearts;</span>
                <span>About Me</span>
              </h2>

              <div className={styles.aboutText}>
                <p>
                  Hi, I&rsquo;m HamsterGirl 🐹🌸
                  <br />
                  My real name is Faina Valentine, and I also go by Yukai
                  Yuki.
                </p>

                <p>
                  I&rsquo;m a creator, gamer, streamer, professional
                  overthinker, snack destroyer, cat-obsessed gremlin, and
                  someone with a chaotic brain that refuses to stay in one
                  genre.
                </p>

                <p>
                  My world is a mix of games, anime, cats, food, weird humor,
                  real-life chaos, and emotional honesty.
                  <br />
                  I love making people laugh, feel less alone, and think:
                  <br />
                  &ldquo;Okay, she&rsquo;s insane, but I get her.&rdquo;
                </p>
              </div>

              <button
                type="button"
                className={styles.moreToggle}
                onClick={() => setModalOpen(true)}
              >
                <span>More</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div
            className={styles.charactersRow}
            id="characters"
            aria-labelledby="characters-title"
          >
            <h2 className={styles.cardTitle} id="characters-title">
              <span aria-hidden="true">🐾</span>
              <span>Main Characters</span>
            </h2>

            <ul className={styles.charactersList}>
              {characters.map((character) => (
                <li key={character.name} className={styles.characterItem}>
                  {character.href ? (
                    <a
                      className={styles.characterAvatar}
                      href={character.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${character.name} on Instagram`}
                    >
                      <Image
                        src={character.image}
                        alt={character.name}
                        width={240}
                        height={240}
                      />
                    </a>
                  ) : (
                    <span className={styles.characterAvatar}>
                      <Image
                        src={character.image}
                        alt={character.name}
                        width={240}
                        height={240}
                      />
                    </span>
                  )}
                  <span className={styles.characterName}>
                    <span aria-hidden="true">&hearts;</span> {character.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div
            className={styles.outfitsRow}
            id="outfits"
            aria-labelledby="outfits-title"
          >
            <h2 className={styles.cardTitle} id="outfits-title">
              <span aria-hidden="true">🐾</span>
              <span>Outfits &amp; Character Skins</span>
            </h2>

            <div className={styles.outfitsGalleryWrap}>
              <button
                type="button"
                className={`${styles.galleryArrow} ${styles.galleryArrowLeft}`}
                onClick={() => scrollGallery(-1)}
                aria-label="Scroll outfits left"
              >
                ‹
              </button>

              <ul className={styles.outfitsGallery} ref={galleryRef}>
                {outfits.map((outfit, index) => (
                  <li key={outfit.label} className={styles.outfitItem}>
                    <button
                      type="button"
                      className={styles.outfitPhotoWrap}
                      onClick={() => setActiveOutfit(index)}
                    >
                      <Image
                        className={styles.outfitPhoto}
                        src={outfit.image}
                        alt={outfit.label}
                        width={outfit.width}
                        height={outfit.height}
                      />
                    </button>
                    <span className={styles.outfitLabel}>{outfit.label}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`${styles.galleryArrow} ${styles.galleryArrowRight}`}
                onClick={() => scrollGallery(1)}
                aria-label="Scroll outfits right"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onClick={() => setModalOpen(false)}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setModalOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <h2 className={styles.cardTitle} id="about-modal-title">
              <span aria-hidden="true">&hearts;</span>
              <span>About Me</span>
            </h2>

            <div className={styles.modalBody}>
              <AboutBio />
            </div>
          </div>
        </div>
      )}

      {activeOutfit !== null && (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onClick={() => setActiveOutfit(null)}
        >
          <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={outfits[activeOutfit].label}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setActiveOutfit(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <Image
              className={styles.lightboxPhoto}
              src={outfits[activeOutfit].image}
              alt={outfits[activeOutfit].label}
              width={outfits[activeOutfit].width}
              height={outfits[activeOutfit].height}
            />

            <span className={styles.lightboxLabel}>
              {outfits[activeOutfit].label}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
