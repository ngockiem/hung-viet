"use client";

import { useEffect } from "react";
import { initCommon } from "@/lib/legacy/main.js";
import { init as initHome } from "@/lib/legacy/pages/home.js";
import { init as initAbout } from "@/lib/legacy/pages/about.js";
import { init as initCapabilities } from "@/lib/legacy/pages/capabilities.js";
import { init as initProducts } from "@/lib/legacy/pages/products.js";
import { init as initMaterials } from "@/lib/legacy/pages/materials.js";
import { init as initProcess } from "@/lib/legacy/pages/process.js";
import { init as initContact } from "@/lib/legacy/pages/contact.js";

const inits: Record<string, () => void> = {
  home: initHome,
  about: initAbout,
  capabilities: initCapabilities,
  products: initProducts,
  materials: initMaterials,
  process: initProcess,
  contact: initContact,
};

export function PageEffects({ page }: { page: string }) {
  useEffect(() => {
    initCommon();
    const run = inits[page];
    if (!run) return;

    // home page needs THREE.js script to be loaded before 3D init
    if (page === "home") {
      let tries = 0;
      const tick = () => {
        const w = window as unknown as { THREE?: unknown; __hvHomeInitDone?: boolean };
        if (w.THREE) {
          if (w.__hvHomeInitDone) return;
          w.__hvHomeInitDone = true;
          run();
          return;
        }
        tries += 1;
        if (tries < 80) window.setTimeout(tick, 50);
      };
      tick();
      return () => {
        const w = window as unknown as { __hvHomeInitDone?: boolean };
        w.__hvHomeInitDone = false;
      };
    }

    run();
  }, [page]);

  return null;
}
