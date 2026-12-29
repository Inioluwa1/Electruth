"use client";

import { useEffect, useRef } from "react";
import styles from "./TabBar.module.css";

export interface TabItem<T extends string> {
  id: T;
  label: string;
}

interface TabBarProps<T extends string> {
  tabs: Array<TabItem<T>>;
  activeTab: T;
  onChange: (tabId: T) => void;
  ariaLabel: string;
}

export function TabBar<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: TabBarProps<T>) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const container = wrapRef.current;
    const activeButton = tabRefs.current[activeTab];
    if (!container || !activeButton) {
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    const buttonCenterRelative =
      buttonRect.left -
      containerRect.left +
      container.scrollLeft +
      buttonRect.width / 2;
    const targetLeft = Math.max(
      0,
      buttonCenterRelative - container.clientWidth / 2
    );

    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [activeTab]);

  return (
    <div ref={wrapRef} className={styles.tabWrap}>
      <div className={styles.tabList} role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
              onClick={() => onChange(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
