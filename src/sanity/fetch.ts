import { cache } from "react";

import { getSanityClient } from "@/sanity/client";
import type {
  MarketingPageDetail,
  MarketingPageSitemapEntry,
  PostDetail,
  PostListItem,
  PostSitemapEntry,
} from "@/sanity/queries";
import {
  marketingPageByPathQuery,
  marketingPageSitemapQuery,
  postBySlugQuery,
  postSitemapQuery,
  postSlugsQuery,
  postsQuery,
} from "@/sanity/queries";

export async function getPublishedPosts(): Promise<PostListItem[]> {
  const client = getSanityClient();
  if (!client) {
    return [];
  }

  return client.fetch<PostListItem[]>(postsQuery);
}

export async function getPublishedPostSlugs(): Promise<string[]> {
  const client = getSanityClient();
  if (!client) {
    return [];
  }

  try {
    return await client.fetch<string[]>(postSlugsQuery);
  } catch (error) {
    console.error("[sanity] getPublishedPostSlugs failed", error);
    return [];
  }
}

export async function getPublishedPostsForSitemap(): Promise<PostSitemapEntry[]> {
  const client = getSanityClient();
  if (!client) {
    return [];
  }

  try {
    return await client.fetch<PostSitemapEntry[]>(postSitemapQuery);
  } catch (error) {
    console.error("[sanity] getPublishedPostsForSitemap failed", error);
    return [];
  }
}

export async function getPublishedPostBySlug(
  slug: string
): Promise<PostDetail | null> {
  const client = getSanityClient();
  if (!client) {
    return null;
  }

  return client.fetch<PostDetail | null>(postBySlugQuery, { slug });
}

export const getPublishedMarketingPageByPath = cache(
  async (path: string): Promise<MarketingPageDetail | null> => {
    const client = getSanityClient();
    if (!client) {
      return null;
    }

    try {
      return await client.fetch<MarketingPageDetail | null>(marketingPageByPathQuery, { path });
    } catch (error) {
      console.error("[sanity] getPublishedMarketingPageByPath failed", error);
      return null;
    }
  }
);

export async function getPublishedMarketingPagesForSitemap(): Promise<MarketingPageSitemapEntry[]> {
  const client = getSanityClient();
  if (!client) {
    return [];
  }

  try {
    return await client.fetch<MarketingPageSitemapEntry[]>(marketingPageSitemapQuery);
  } catch (error) {
    console.error("[sanity] getPublishedMarketingPagesForSitemap failed", error);
    return [];
  }
}
