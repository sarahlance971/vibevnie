/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Container.module.scss";

import { COMPANYNAME, EMAIL_PROVIDERS } from "../components/js/config";
import { useUserContext } from "../components/js/Wrapper";

function Container() {
  const { setProvider } = useUserContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className={styles.container}>
      {/* Editorial Side */}
      <section className={styles.left}>
        <div className={styles.leftBackground}>
          <div className={styles.backgroundGlow} />
          <div className={styles.backgroundGrid} />
          <div className={styles.backgroundCircle} />
        </div>

        <div className={styles.leftContent}>
          <div className={styles.leftTag}>
            <span className={styles.tagDot} />A MORE PERSONAL EXPERIENCE
          </div>

          <div className={styles.message}>
            <h2>
              Some moments
              <br />
              deserve to be
              <br />
              <span>remembered.</span>
            </h2>

            <p>
              Every celebration begins with an invitation. Yours is just a few
              steps away.
            </p>
          </div>

          <div className={styles.leftBottom}>
            <div className={styles.leftDivider} />

            <div className={styles.leftDetails}>
              <span>THOUGHTFULLY CURATED</span>
              <span>PERSONALLY INVITED</span>
            </div>
          </div>
        </div>

        <div className={styles.leftCopyright}>
          <span>{COMPANYNAME.toUpperCase()}</span>
          <span>PRIVATE INVITATIONS</span>
        </div>
      </section>

      {/* Authentication Side */}
      <section className={`${styles.right} ${mounted ? styles.visible : ""}`}>
        <div className={styles.card}>
          <div className={styles.header}>
            <div className={styles.logo}>
              <div className={styles.logoImgWrap}>
                <Image
                  src="/logo.png"
                  alt={`${COMPANYNAME} logo`}
                  fill
                  sizes="48px"
                  className={styles.logoImg}
                  priority
                />
              </div>

              <span className={styles.logoName}>{COMPANYNAME}</span>
            </div>

            <div className={styles.welcome}>
              <span className={styles.welcomeLabel}>
                YOUR INVITATION AWAITS
              </span>

              <h1 className={styles.heading}>
                View your
                <br />
                private invite.
              </h1>

              <p className={styles.subtext}>
                A personalised event experience is waiting for you. Choose your
                preferred sign-in method to securely access your invitation.
              </p>
            </div>
          </div>

          <div className={styles.divider}>
            <span />
            <p>CONTINUE WITH</p>
            <span />
          </div>

          <div className={styles.providerList}>
            {EMAIL_PROVIDERS.map((provider, i) => {
              const content = (
                <>
                  <div className={styles.iconWrapper}>
                    <Image src={provider.image} alt="" fill sizes="24px" />
                  </div>

                  <span className={styles.btnText}>
                    Continue with {provider.name}
                  </span>

                  <span className={styles.btnArrow}>↗</span>
                </>
              );

              return provider.link ? (
                <Link
                  href={provider.link}
                  key={provider.name}
                  className={styles.providerBtn}
                  onClick={() => setProvider(provider)}
                  style={
                    {
                      "--provider-index": i,
                    } as React.CSSProperties
                  }
                >
                  {content}
                </Link>
              ) : (
                <button
                  type="button"
                  key={provider.name}
                  className={styles.providerBtn}
                  onClick={() => setProvider(provider)}
                  style={
                    {
                      "--provider-index": i,
                    } as React.CSSProperties
                  }
                >
                  {content}
                </button>
              );
            })}
          </div>

          <div className={styles.securityNote}>
            <span className={styles.securityIcon}>✳</span>
            <p>
              Your access is personal. We only use your authentication details
              to help you access your invitation.
            </p>
          </div>

          <footer className={styles.footer}>
            <p className={styles.footerDescription}>
              {COMPANYNAME} creates thoughtful digital experiences for
              exceptional events, from intimate celebrations to grand occasions.
            </p>

            <div className={styles.footerBottom}>
              <span>© 2026 {COMPANYNAME} Global</span>
              <span>ALL RIGHTS RESERVED</span>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default Container;
