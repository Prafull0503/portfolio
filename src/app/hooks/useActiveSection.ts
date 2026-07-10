"use client";

import { useEffect, useState } from "react";

export function useActiveSection(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const latestEntries = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          latestEntries.set(entry.target.id, entry);
        }

        const visible = Array.from(latestEntries.values()).filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        // Among sections currently overlapping the trigger band, the active one is
        // whichever started most recently — i.e. the largest (closest-to-zero) top,
        // not the smallest. A tall section scrolled mostly out of view still has a
        // very negative top even while its last sliver overlaps the band, so picking
        // the smallest top would wrongly keep it "active" after the next section
        // has already taken over the band.
        const active = visible.reduce((a, b) =>
          a.boundingClientRect.top >= b.boundingClientRect.top ? a : b,
        );
        setActiveId(active.target.id);
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
