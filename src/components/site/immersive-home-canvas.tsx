"use client";

import type { ReactNode } from "react";

import { ContactSection } from "@/components/site/contact-section";
import { Immersive3DSite } from "@/components/site/immersive-3d-site";
import { RumikStory } from "@/components/site/rumik-story";
import { SiteFooter } from "@/components/site/site-footer";

/**
 * Helios + story WebGL homepage shell. Loaded only via idle import so it
 * stays off the critical JS path. Optional children slot the crawlable SEO
 * pack below the story and above contact/footer.
 */
export function ImmersiveHomeCanvas({ children }: { children?: ReactNode }) {
  return (
    <Immersive3DSite>
      <RumikStory />
      {children}
      <ContactSection />
      <SiteFooter />
    </Immersive3DSite>
  );
}
