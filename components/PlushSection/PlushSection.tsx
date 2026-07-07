import Image from "next/image";
import styles from "./PlushSection.module.css";

const shopUrl = "https://www.gimmeswag.com";
const pledgeUrl = "https://www.gimmeswag.com/products/hamstergirl-plush";

export function PlushSection() {
  return (
    <section className={styles.section} id="plush" aria-labelledby="plush-title">
      <div className={`container ${styles.card}`}>
        <h2 className={styles.plushTitle} id="plush-title">
          Support the HamsterGirl Plush
        </h2>

        <div className={styles.row}>
          <div className={styles.copy}>
            <h3 className={styles.subheading}>
              MAKE HAMSTERGIRL REAL <span aria-hidden="true">🐹</span>
            </h3>

            <p>
              My tiny chaotic hamster gremlin might become a real plushie with{" "}
              <a
                className={styles.inlineLink}
                href={shopUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Gimme Swag!
              </a>{" "}
              This is so exciting!
            </p>

            <p>
              HamsterGirl is a cute, cozy little mascot inspired by my weird
              anime-girl universe, my gamer cat-ear headphones, snack chaos,
              cats, and all of you little gremlins/chompers who make this
              community feel alive.
            </p>

            <p>
              To make her real, we need 100 supporters during the Early Access
              Pledge Campaign.
            </p>

            <a
              className={styles.pledgeButton}
              href={pledgeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true">🐹</span>
              <span>PLEDGE $2 TO HELP MAKE HER REAL</span>
            </a>
          </div>

          <div className={styles.visual}>
            <Image
              className={styles.plushPhoto}
              src="/images/plush/hamster-plush.png"
              alt="HamsterGirl plush — a cozy hamster with cat-ear headphones holding a heart"
              width={800}
              height={753}
            />
          </div>
        </div>

        <div className={styles.howItWorks}>
          <h3 className={styles.subheading}>How it works:</h3>

          <ul className={styles.infoList}>
            <li>
              <span aria-hidden="true">🐹</span> The plush costs $34.99
            </li>
            <li>
              <span aria-hidden="true">💗</span> The $2 pledge is an Early Access
              deposit, not the full price
            </li>
            <li>
              <span aria-hidden="true">✨</span> If we reach 100 supporters,
              HamsterGirl will move into the design and sample development stage
            </li>
            <li>
              <span aria-hidden="true">💸</span> Your $2 pledge will be applied
              toward your final plush purchase
            </li>
            <li>
              <span aria-hidden="true">↩️</span> If we don&rsquo;t reach the
              goal, all pledges will be fully refunded
            </li>
            <li>
              <span aria-hidden="true">🌍</span> Ships worldwide (shipping costs
              may vary by country)
            </li>
            <li>
              <span aria-hidden="true">📦</span> Orders, payments, shipping,
              refunds, and customer support are all handled by Gimme Swag
            </li>
          </ul>

          <div className={styles.campaignMeta}>
            <p>
              <strong>Campaign Dates:</strong> July 7 &ndash; July 17, 2026
            </p>
            <p>
              <strong>Goal:</strong> 100 supporters
            </p>
          </div>

          <p className={styles.disclaimer}>
            Images shown are concept/reference artwork. The final plush may vary
            slightly.
          </p>

          <p className={styles.rally}>
            Let&rsquo;s make this tiny gremlin real together.
          </p>
          <p className={styles.chompers}>100 Chompers needed 🐹💗</p>

          <a
            className={styles.pledgeButton}
            href={pledgeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">🐹</span>
            <span>Get the HamsterGirl Plush</span>
          </a>
        </div>
      </div>
    </section>
  );
}
