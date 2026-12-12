import type { Metadata } from "next";

import { HomeImmersiveExperience } from "@/components/site/home-immersive-experience";
import { HomeSeoContent } from "@/components/site/home-seo-content";
import { JsonLd } from "@/components/site/json-ld";
import { SitePageShell } from "@/components/site/site-page-shell";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { homeFaqs } from "@/lib/phase-6-extractability-content";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  faqPageJsonLd,
  pageMetadata,
} from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return metadataFromMarketingPage(
    "/",
    pageMetadata({
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      path: "/",
    })
  );
}

export default function Home() {
  return (
    <SitePageShell immersive3d showFooter={false}>
      <JsonLd data={faqPageJsonLd(homeFaqs)} />
      <HomeImmersiveExperience>
        <HomeSeoContent />
      </HomeImmersiveExperience>
    </SitePageShell>
  );
}
