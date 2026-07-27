import Image from "next/image";
import styles from "./PlushSection.module.css";

const emailHref = "mailto:fainavalentine@gmail.com";

export function PlushSection() {
  return (
    <section
      className={styles.section}
      id="work-with-me"
      aria-labelledby="work-with-me-title"
    >
      <div className={`container ${styles.card}`}>
        <div className={styles.row}>
          <div className={styles.copy}>
            <h2 className={styles.plushTitle} id="work-with-me-title">
              <Image
                className={styles.titleHeartSticker}
                src="/images/work-with-me/heart-sticker.png"
                alt=""
                width={1024}
                height={1024}
              />
              <span>Work With Me</span>
            </h2>

            <p className={styles.lead}>
              Open to collaborations, brand deals, sponsorships and cute
              projects!
            </p>

            <p>
              If your brand loves cozy gaming, kawaii chaos, snacks, cats, cute
              outfits or wholesome creator energy, let&rsquo;s make something
              sweet together.
            </p>

            <p>
              For partnerships, sponsored content, UGC, event invites, gifting
              and creative campaigns, send me a note and tell me what you have
              in mind.
            </p>

            <div className={styles.buttonScene}>
              <Image
                className={`${styles.mailButtonSticker} ${styles.mailButtonStickerBack}`}
                src="/images/work-with-me/mail-sticker.png"
                alt=""
                width={1024}
                height={1024}
              />
              <a className={styles.emailButton} href={emailHref}>
                <span className={styles.buttonIcon} aria-hidden="true">
                  &#9993;
                </span>
                <span>Let&apos;s create something amazing!</span>
              </a>
              <Image
                className={`${styles.mailButtonSticker} ${styles.mailButtonStickerFront}`}
                src="/images/work-with-me/mail-sticker.png"
                alt=""
                width={1024}
                height={1024}
              />
            </div>
          </div>

          <div className={styles.visual}>
            <Image
              className={styles.plushPhoto}
              src="/images/plush/hamster-plush.png"
              alt="HamsterGirl mascot holding a heart"
              width={800}
              height={753}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
