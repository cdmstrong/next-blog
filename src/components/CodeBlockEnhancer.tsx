"use client";

import { useEffect, useRef } from "react";

export function CodeBlockEnhancer() {
  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    function enhanceCodeBlocks() {
      const pres = document.querySelectorAll<HTMLElement>(".prose pre");
      pres.forEach((pre) => {
        if (pre.dataset.enhanced) return;
        pre.dataset.enhanced = "true";

        pre.classList.add("group/pre");

        const code = pre.querySelector("code");
        if (!code) return;

        const text = code.textContent || "";

        const btn = document.createElement("button");
        btn.className =
          "absolute top-3 right-3 z-10 rounded-md p-1.5 text-zinc-400 opacity-0 transition-all hover:bg-zinc-700 hover:text-zinc-200 group-hover/pre:opacity-100 focus:opacity-100";
        btn.setAttribute("aria-label", "Copy code");
        btn.type = "button";
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;

        btn.addEventListener("click", async () => {
          try {
            if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(text);
            } else {
              const ta = document.createElement("textarea");
              ta.value = text;
              ta.style.cssText = "position:fixed;opacity:0";
              document.body.appendChild(ta);
              ta.select();
              document.execCommand("copy");
              document.body.removeChild(ta);
            }
            btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400"><polyline points="20 6 9 17 4 12"/></svg>`;
            setTimeout(() => {
              btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
            }, 2000);
          } catch {
          }
        });

        pre.style.position = "relative";
        pre.appendChild(btn);
      });
    }

    enhanceCodeBlocks();

    observerRef.current = new MutationObserver(enhanceCodeBlocks);
    observerRef.current.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return null;
}
