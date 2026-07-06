import Script from "next/script";
import styles from "./FeaturedSection.module.css";

const instagramReelUrl = "https://www.instagram.com/reel/DT2XM7GDInP/";

export function FeaturedSection() {
  return (
    <section className={styles.section} id="youtube">
      <div className={`container ${styles.grid}`}>
        <article className={styles.videoCard} aria-labelledby="featured-video">
          <h2 className={styles.cardTitle} id="featured-video">
            <span aria-hidden="true">&hearts;</span>
            Featured Video
          </h2>

          <div className={styles.videoContent}>
            <div className={styles.videoFrame}>
              <iframe
                src="https://www.youtube.com/embed/2ypUTkBaSU8?si=rd5YUfgzvfmribF8"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className={styles.videoCopy}>
              <p className={styles.videoTitle}>
                Cozy Gamer Evening + Cats & Snacks
              </p>

              <a className={styles.youtubeButton} href="#youtube">
                <span className={styles.youtubeIcon} aria-hidden="true" />
                <span>Watch Now on YouTube</span>
              </a>
            </div>
          </div>
        </article>

        <article className={styles.loreCard} aria-labelledby="chomp-lore">
          <div className={styles.loreCopy}>
            <h2 className={styles.cardTitle} id="chomp-lore">
              <span aria-hidden="true">&hearts;</span>
              Chomp Chomp Lore
            </h2>

            <p className={styles.loreText}>
              Once upon a time, a tiny hamster discovered the most powerful
              weapon in the world... Snacks. And so began the legend of CHOMP
              CHOMP.
            </p>

            <a
              className={styles.storyButton}
              href={instagramReelUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>View on Instagram</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className={styles.instagramWrap}>
            <div className={styles.instagramClip}>
              <blockquote
                className={`instagram-media ${styles.instagramMedia}`}
                data-instgrm-permalink={`${instagramReelUrl}?utm_source=ig_embed&utm_campaign=loading`}
                data-instgrm-version="14"
              >
                <a href={instagramReelUrl} target="_blank" rel="noreferrer">
                  View this post on Instagram
                </a>
              </blockquote>
            </div>
          </div>
        </article>
      </div>

      <Script
        async
        src="https://www.instagram.com/embed.js"
        strategy="afterInteractive"
      />
    </section>
  );
}
