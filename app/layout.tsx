import React from "react";
import { BottomTabs } from "@/components/BottomTabs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE_STRINGS } from "@/lib/strings";
import styles from "./layout.module.css";

export const metadata = {
  title: {
    default: `${SITE_STRINGS.brandName} | ${SITE_STRINGS.tagline}`,
    template: SITE_STRINGS.titleTemplate,
  },
  description:
    "A neutral civic information website giving Nigerians a sourced, citable record of the 2027 presidential candidates.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        {SITE_STRINGS.skipToContent}
      </a>
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <BottomTabs />
    </div>
  );
}
