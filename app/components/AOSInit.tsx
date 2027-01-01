"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AOSInit() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    import("aos").then(({ default: AOS }) => {
      if (cancelled) return;

      AOS.init({
        duration: 650,
        easing: "ease-out-cubic",
        once: true,
        offset: 70,
        mirror: false,
      });
      AOS.refreshHard();
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
