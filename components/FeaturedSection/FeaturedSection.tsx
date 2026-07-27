"use client";

import { useEffect } from "react";
import Image from "next/image";
import Script from "next/script";
import styles from "./FeaturedSection.module.css";

const instagramReelUrl = "https://www.instagram.com/reel/DT2XM7GDInP/";
const instagramProfileUrl = "https://www.instagram.com/faina_valentine?igsh=aHY5aDF4cXZ6OXc2&utm_source=qr";
const youtubeChannelUrl = "https://youtube.com/@hamstergirlnya?si=JVefhNQ4yHyfneII";

function processInstagramEmbeds() {
    const instagram = (window as Window & {
        instgrm?: { Embeds?: { process: () => void } };
    }).instgrm;

    instagram?.Embeds?.process();
}

export function FeaturedSection() {
    useEffect(() => {
        processInstagramEmbeds();
    }, []);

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

                            <a
                                className={styles.youtubeButton}
                                href={youtubeChannelUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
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
                            <span>
                                Once upon a time, a tiny hamster discovered the most powerful
                                weapon in the world: CHOMP CHOMP. But a wicked beast known as
                                the Chomper wanted that power for himself and tried to destroy
                                the little hamster.
                            </span>

                            <span>
                                What the Chomper didn&rsquo;t know was that this hamster was no
                                ordinary fluffball - he carried the power of the Chompiverse
                                itself. With that power, he defeated the giant Chomper... or so
                                it seemed.
                            </span>

                            <span>
                                Because every time the Chomper falls, he rises again, stronger,
                                meaner, and hungrier than before. And so the battle continues.
                            </span>

                            <span>Who will win this endless CHOMP CHOMP war?</span>
                        </p>

                        <a
                            className={styles.storyButton}
                            href={instagramProfileUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span>View on Instagram</span>
                            <span aria-hidden="true">&rarr;</span>
                        </a>
                    </div>

                    <div className={styles.loreHamster} aria-hidden="true">
                        <Image
                            src="/images/plush/hamster-plush.png"
                            alt=""
                            width={450}
                            height={450}
                        />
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
                onLoad={processInstagramEmbeds}
                onReady={processInstagramEmbeds}
            />
        </section>
    );
}
