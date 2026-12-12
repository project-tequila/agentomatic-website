import type { Metadata } from "next";

import { HomeImmersiveExperience } from "@/components/site/home-immersive-experience";
import { HomeSeoContent } from "@/components/site/home-seo-content";
import { SitePageShell } from "@/components/site/site-page-shell";
import { metadataFromMarketingPage } from "@/lib/marketing-page-metadata";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/seo";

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
      <HomeImmersiveExperience>
        <HomeSeoContent />
      </HomeImmersiveExperience>
    </SitePageShell>
  );
}
