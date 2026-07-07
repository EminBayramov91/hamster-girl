"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./Header.module.css";

const navigationItems = [
  { label: "Home", href: "#home", active: true },
  { label: "Plush", href: "#plush" },
  { label: "About", href: "#about" },
  { label: "Characters", href: "#characters" },
  { label: "Outfits", href: "#outfits" },
  { label: "Featured", href: "#youtube" },
  { label: "From You", href: "#finds" },
  { label: "Find me", href: "#find-me" },
];

const emailHref = "mailto:fainavalentine@gmail.com";

export function Header() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.removeAttribute("open");
  };

  return (
    <header className={styles.header}>
      <div className={styles.shell}>
        <a className={styles.logoLink} href="#home" aria-label="HamsterGirl home">
          <Image
            className={styles.logo}
            src="/images/logo-2.png"
            alt="HamsterGirl"
            width={500}
            height={445}
            priority
          />
        </a>

        <nav className={styles.navigation} aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              className={`${styles.navLink} ${item.active ? styles.active : ""}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className={styles.connectButton} href={emailHref}>
          <span className={styles.connectIcon} aria-hidden="true">
            &#9825;
          </span>
          <span>Let&apos;s Connect</span>
        </a>

        <details className={styles.mobileMenu} ref={mobileMenuRef}>
          <summary className={styles.burgerButton} aria-label="Open navigation menu">
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
          </summary>

          <div className={styles.mobilePanel}>
            {navigationItems.map((item) => (
              <a
                key={item.href}
                className={`${styles.mobileLink} ${
                  item.active ? styles.mobileActive : ""
                }`}
                href={item.href}
                onClick={closeMobileMenu}
              >
                {item.label}
              </a>
            ))}

            <a
              className={`${styles.connectButton} ${styles.mobileConnect}`}
              href={emailHref}
              onClick={closeMobileMenu}
            >
              <span className={styles.connectIcon} aria-hidden="true">
                &#9825;
              </span>
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}
