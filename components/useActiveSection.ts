"use client";

import { useEffect, useState } from "react";

/**
 * Scroll spy. Tracks which section is in the upper band of the viewport so
 * the header and the bus rail can agree on where the reader is.
 *
 * The rootMargin crops the observation box to a horizontal band near the top
 * of the screen, which is far more stable than threshold-based detection when
 * sections differ wildly in height.
 */
export function useActiveSection(ids: readonly string[], fallback = "") {
  const [active, setActive] = useState(fallback);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
