import { createClient, type SanityClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

let client: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured()) {
    return null;
  }

  if (!client) {
    const token = process.env.SANITY_API_READ_TOKEN;
    client = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: !token,
      perspective: "published",
      ...(token ? { token } : {}),
    });
  }

  return client;
}
