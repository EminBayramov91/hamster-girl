"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Header.module.css";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Find me", href: "#find-me" },
  { label: "About", href: "#about" },
  { label: "Featured", href: "#youtube" },
  { label: "From You", href: "#finds" },
  { label: "Work", href: "#work-with-me" },
];

const emailHref = "mailto:fainavalentine@gmail.com";

export function Header() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const updateActiveHash = () => {
      setActiveHash(window.location.hash || "#home");
    };

    updateActiveHash();
    window.addEventListener("hashchange", updateActiveHash);

    return () => window.removeEventListener("hashchange", updateActiveHash);
  }, []);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.removeAttribute("open");
  };

  const handleNavClick = (href: string) => {
    setActiveHash(href);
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
              className={`${styles.navLink} ${
                activeHash === item.href ? styles.active : ""
              }`}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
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
                  activeHash === item.href ? styles.mobileActive : ""
                }`}
                href={item.href}
                onClick={() => {
                  handleNavClick(item.href);
                  closeMobileMenu();
                }}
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
