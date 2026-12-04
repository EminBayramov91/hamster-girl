import Image from "next/image";
import styles from "./Footer.module.css";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/faina_valentine?igsh=aHY5aDF4cXZ6OXc2&utm_source=qr",
    icon: "/icons/sticker_instagram.png",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@hamstergirlnya?si=-x_cBVl4eq7VGSOO",
    icon: "/icons/sticker_youtube.png",
  },
  {
    label: "Twitch",
    href: "https://www.twitch.tv/hamstergirlnya",
    icon: "/icons/sticker_twitch.png",
  },
  {
    label: "Discord",
    href: "https://discord.gg/ZRqQQHk9J",
    icon: "/icons/sticker_discord.png",
  },
  {
    label: "Patreon",
    href: "https://patreon.com/hamstergirlnya?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink",
    icon: "/icons/sticker_patreon.png",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@faina_valentinee?_r=1&_t=ZS-9BvSBLDVJ3M",
    icon: "/icons/sticker_tiktok.png",
  },
  {
    label: "X",
    href: "https://x.com/fainavalentine?s=11",
    icon: "/icons/sticker_x.png",
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/s/Q789kP1",
    icon: "/icons/sticker_fiverr.png",
  },
  {
    label: "Email",
    href: "mailto:fainavalentine@gmail.com",
    icon: "/icons/sticker_mail.png",
  },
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
            width={500}
            height={445}
          />
        </a>

        <section className={styles.friendSection} aria-labelledby="footer-friends">
          <h2 className={styles.title} id="footer-friends">
            LET&apos;S BE FRIENDS!
          </h2>

          <ul className={styles.socialList}>
            {socialLinks.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
              <li key={item.label}>
                <a
                  className={styles.socialLink}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <span className={styles.socialIconWrap}>
                    <Image
                      className={styles.socialIcon}
                      src={item.icon}
                      alt=""
                      width={400}
                      height={400}
                    />
                  </span>
                  <span className={styles.socialLabel}>{item.label}</span>
                </a>
              </li>
              );
            })}
          </ul>
        </section>

        <span className={styles.paw} aria-hidden="true" />
      </div>
    </footer>
  );
}
