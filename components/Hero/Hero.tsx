import Image from "next/image";
import styles from "./Hero.module.css";

const socialLinks = [
  {
    label: "Instagram",
    href: "#instagram",
    icon: "/icons/sticker_instagram.png",
  },
  {
    label: "YouTube",
    href: "#youtube",
    icon: "/icons/sticker_youtube.png",
  },
  {
    label: "TikTok",
    href: "#tiktok",
    icon: "/icons/sticker_tiktok.png",
  },
  {
    label: "Twitch",
    href: "#twitch",
    icon: "/icons/sticker_twitch.png",
  },
  {
    label: "Discord",
    href: "#discord",
    icon: "/icons/sticker_discord.png",
  },
];

export function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Image
            className={styles.titleSticker}
            src="/images/hero/hero_title.png"
            alt="Hi, I'm a HamsterGirl, Faina Valentine"
            width={1448}
            height={1086}
            priority
          />

          <h1 className="visually-hidden">
            Hi, I&apos;m a HamsterGirl, Faina Valentine
          </h1>

          <p className={styles.description}>
            Gamer, streamer & cat-powered walking meme 🐾
            Just an anime girl and snack destroyer.
            Welcome to my cozy little weirdo world!
          </p>

          <div className={styles.actions}>
            <a className={styles.primaryButton} href="#youtube">
              <span className={styles.playIcon} aria-hidden="true" />
              <span>Watch on YouTube</span>
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.frame}>
            <div className={styles.photoWrap}>
              <Image
                className={styles.mainPhoto}
                src="/images/hero/hero_main_photo.jpg"
                alt="Faina holding her cat in a pink gaming room"
                width={2268}
                height={4032}
                priority
              />
            </div>

            <Image
              className={`${styles.decor} ${styles.heartTop}`}
              src="/images/hero/hero_heart.png"
              alt=""
              width={1254}
              height={1254}
            />
            <Image
              className={`${styles.decor} ${styles.pawTop}`}
              src="/images/hero/hero_paw.png"
              alt=""
              width={1254}
              height={1254}
            />
          </div>
        </div>
      </div>

      <div className={`container ${styles.findMe}`}>
        <div className={styles.findLabel}>
          <span>Find me</span>
        </div>

        <ul className={styles.socialList} aria-label="Social links">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a className={styles.socialLink} href={item.href}>
                <Image
                  className={styles.socialIcon}
                  src={item.icon}
                  alt=""
                  width={320}
                  height={260}
                />
                <span className={styles.socialName}>♥ {item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
