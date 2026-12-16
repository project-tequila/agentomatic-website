import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AuthorEeatCard } from "@/components/blog/author-eeat-card";
import { PostBody } from "@/components/blog/post-body";
import { JsonLd } from "@/components/site/json-ld";
import { SiteMain } from "@/components/site/marketing-page";
import { SitePageShell } from "@/components/site/site-page-shell";
import { formatPostDate } from "@/lib/format-date";
import {
  formatAuthorByline,
  shouldShowAuthorEeatCard,
} from "@/lib/phase-13-core-eeat-content";
import {
  articleJsonLd,
  breadcrumbItemsForPath,
  breadcrumbJsonLd,
  pageMetadata,
  withBrandTitle,
} from "@/lib/seo";
import { getPublishedPostBySlug, getPublishedPostSlugs } from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getPublishedPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "note not found — agentomatic",
      robots: { index: false, follow: false },
    };
  }

  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;
  const ogImage = post.coverImage
    ? urlForImage(post.coverImage).width(1200).height(630).url()
    : undefined;

  return pageMetadata({
    title: withBrandTitle(title),
    description,
    path: `/blog/${slug}`,
    twitterImages: ogImage ? [ogImage] : undefined,
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: post.coverImage?.alt || post.title,
              },
            ],
          }
        : {}),
    },
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const coverUrl = post.coverImage
    ? urlForImage(post.coverImage).width(1400).auto("format").url()
    : null;

  const ogImageUrl = post.coverImage
    ? urlForImage(post.coverImage).width(1200).height(630).url()
    : undefined;

  const crumbs = breadcrumbItemsForPath(`/blog/${slug}`, post.title);
  const byline = formatAuthorByline(post.authorName);
  const showAuthorCard = shouldShowAuthorEeatCard(post.authorName);

  return (
    <SitePageShell>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.seoDescription ?? post.excerpt,
          slug,
          publishedAt: post.publishedAt,
          dateModified: post._updatedAt,
          authorName: post.authorName,
          imageUrl: ogImageUrl,
        })}
      />
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <SiteMain>
        <article className="site-blog-article w-full">
          <div className="site-page-header w-full">
            <p className="site-card__meta">
              <Link href="/blog" className="site-link hover:opacity-80">
                Shop Talk
              </Link>
              <span aria-hidden> · </span>
              <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              {byline ? (
                <>
                  <span aria-hidden> · </span>
                  <span>
                    {showAuthorCard ? (
                      <a href="#author" className="site-link hover:opacity-80">
                        {byline}
                      </a>
                    ) : (
                      byline
                    )}
                  </span>
                </>
              ) : null}
            </p>
            <h1 className="site-display mt-4">{post.title}</h1>
            {post.excerpt ? <p className="site-lead">{post.excerpt}</p> : null}
          </div>

          {coverUrl ? (
            <figure className="site-blog-cover">
              <Image
                src={coverUrl}
                alt={post.coverImage?.alt || post.title}
                width={1400}
                height={418}
                className="site-blog-cover__img"
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </figure>
          ) : null}

          <div className="mt-10 w-full">
            <PostBody value={post.body} />
          </div>

          {showAuthorCard ? <AuthorEeatCard /> : null}

          <div className="mt-12 w-full border-t border-[var(--rumik-surface-border)] pt-8">
            <Link href="/blog" className="site-link text-sm hover:opacity-80">
              ← Back to Shop Talk
            </Link>
          </div>
        </article>
      </SiteMain>
    </SitePageShell>
  );
}
