
"use client";

import { useEffect } from "react";

export default function NavigationFix() {
  useEffect(() => {
    function handleNavigation(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      const id = decodeURIComponent(href.slice(1));
      if (!id) return;

      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();

      const navbar = document.querySelector<HTMLElement>(".navbar");
      const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;

      const sectionTop =
        window.scrollY +
        section.getBoundingClientRect().top -
        navbarHeight -
        12;

      window.history.pushState(null, "", `#${id}`);

      window.scrollTo({
        top: Math.max(0, sectionTop),
        behavior: "smooth",
      });
    }

    document.addEventListener("click", handleNavigation);

    return () => {
      document.removeEventListener("click", handleNavigation);
    };
  }, []);

  return null;
}
