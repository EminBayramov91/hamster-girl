import Image from "next/image";
import styles from "./FindMeSection.module.css";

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

export function FindMeSection() {
  return (
    <section
      className={styles.section}
      id="find-me"
      aria-labelledby="find-me-title"
    >
      <div className={`container ${styles.shell}`}>
        <div className={styles.findLabel}>
          <h2 id="find-me-title">Find me</h2>
        </div>

        <ul className={styles.socialList} aria-label="Social links">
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
                <Image
                  className={styles.socialIcon}
                  src={item.icon}
                  alt=""
                  width={400}
                  height={400}
                />
                <span className={styles.socialName}>&hearts; {item.label}</span>
              </a>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
