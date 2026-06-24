import Image from "next/image";
import styles from "./Footer.module.css";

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
  {
    label: "Email",
    href: "mailto:hello@hamstergirl.com",
    icon: "/icons/sticker_mail.png",
  },
];

const quickLinks = [
  { label: "About Me", href: "#about" },
  { label: "Characters", href: "#characters" },
  { label: "Outfits", href: "#outfits" },
  { label: "Finds", href: "#finds" },
  { label: "Work With Me", href: "#work-with-me" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.shell}>
        <a className={styles.logoLink} href="#home" aria-label="HamsterGirl home">
          <Image
            className={styles.logo}
            src="/images/logo-2.png"
            alt="HamsterGirl"
            width={1250}
            height={1113}
          />
        </a>

        <section className={styles.friendSection} aria-labelledby="footer-friends">
          <h2 className={styles.title} id="footer-friends">
            LET&apos;S BE FRIENDS!
          </h2>

          <ul className={styles.socialList}>
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a className={styles.socialLink} href={item.href}>
                  <span className={styles.socialIconWrap}>
                    <Image
                      className={styles.socialIcon}
                      src={item.icon}
                      alt=""
                      width={320}
                      height={260}
                    />
                  </span>
                  <span className={styles.socialLabel}>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.infoSection}>
          <nav className={styles.quickLinks} aria-label="Footer navigation">
            <h2 className={styles.quickTitle}>QUICK LINKS</h2>
            {quickLinks.map((item) => (
              <a key={item.href} className={styles.quickLink} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <p className={styles.copyright}>
            © 2026 HamsterGirl
            All rights reserved
          </p>
        </div>

        <span className={styles.paw} aria-hidden="true" />
      </div>
    </footer>
  );
}
