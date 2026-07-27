import Image from "next/image";
import styles from "./Hero.module.css";

const youtubeChannelUrl = "https://youtube.com/@hamstergirlnya?si=JVefhNQ4yHyfneII";

export function Hero() {
    return (
        <section className={styles.hero} id="home">
            <div className={`container ${styles.inner}`}>
                <div className={styles.copy}>
                    <Image
                        className={styles.titleSticker}
                        src="/images/hero/hero_title.png"
                        alt="Hi, I'm a HamsterGirl, Faina Valentine"
                        width={900}
                        height={675}
                        priority
                    />

                    <h1 className="visually-hidden">
                        Hi, I&apos;m a HamsterGirl, Faina Valentine
                    </h1>

                    <p className={styles.description}>
                        Gamer, streamer & content creator.
                        Just an anime girl, snack destroyer & cat-powered walking meme.
                        Welcome to my cozy little Chompiverse!
                    </p>

                    <div className={styles.actions}>
                        <a
                            className={styles.primaryButton}
                            href={youtubeChannelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className={styles.playIcon} aria-hidden="true"/>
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
                                width={900}
                                height={1600}
                                priority
                            />
                        </div>

                        <Image
                            className={`${styles.decor} ${styles.heartTop}`}
                            src="/images/hero/hero_heart.png"
                            alt=""
                            width={400}
                            height={400}
                        />
                        <Image
                            className={`${styles.decor} ${styles.pawTop}`}
                            src="/images/hero/hero_paw.png"
                            alt=""
                            width={400}
                            height={400}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
