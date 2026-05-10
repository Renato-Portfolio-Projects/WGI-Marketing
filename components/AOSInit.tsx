"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

type AOSInstance = {
  init: (opts: object) => void;
  refresh: () => void;
  refreshHard: () => void;
};

export default function AOSInit() {
  const pathname = usePathname();

  // On every client-side navigation, completely reinitialize AOS so it
  // picks up the new page's elements. AOS.refresh() only recalculates
  // positions of already-tracked elements and misses new DOM nodes added
  // by Next.js's client-side page swap. refreshHard() wipes the list and
  // rescans from scratch. The 80ms delay lets React finish committing the
  // new page to the DOM before AOS scans it.
  useEffect(() => {
    const id = setTimeout(() => {
      (window as { AOS?: AOSInstance }).AOS?.refreshHard();
    }, 80);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <Script
      src="https://unpkg.com/aos@2.3.1/dist/aos.js"
      strategy="afterInteractive"
      onLoad={() => {
        (window as { AOS?: AOSInstance }).AOS?.init({
          duration: 500,
          once: true,
          offset: 80,
        });
      }}
    />
  );
}
