"use client";

import * as React from "react";

/**
 * Un solo IntersectionObserver para toda la página: marca con .is-in cada [data-reveal]
 * cuando entra en pantalla. También observa nodos nuevos (por ejemplo, al filtrar el catálogo).
 */
export function RevealController() {
  React.useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js-reveal")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const scan = (node: ParentNode) => {
      node.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((element) => io.observe(element));
    };
    scan(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]:not(.is-in)")) io.observe(node);
          scan(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    // Red de seguridad: si algo quedó sin revelar (pestaña en segundo plano, etc.), se muestra igual.
    const safety = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((element) => {
        const box = element.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) element.classList.add("is-in");
      });
    }, 2500);

    return () => {
      window.clearTimeout(safety);
      io.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
