import { DocumentIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const marketingPage = defineType({
  name: "marketingPage",
  title: "Website page",
  type: "document",
  icon: DocumentIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Name in the studio",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "path",
      title: "URL path",
      type: "string",
      group: "content",
      description: "Site path, including the leading slash. The homepage is /.",
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) {
            return true;
          }
          return value.startsWith("/") ? true : "Path must start with /";
        }),
    }),
    defineField({
      name: "group",
      title: "Set",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "Batch 1", value: "batch-1" },
          { title: "Batch 2", value: "batch-2" },
          { title: "Batch 3", value: "batch-3" },
          { title: "Features and guides", value: "features-and-guides" },
          { title: "Live and company", value: "live-and-company" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "usage",
      title: "How the site uses this",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "Full page", value: "full-page" },
          { title: "Title and description only", value: "metadata-only" },
          { title: "Intro above the contact form", value: "contact" },
          { title: "Blog index heading", value: "blog-index" },
          { title: "Blog essay revision", value: "blog-revision" },
        ],
      },
      initialValue: "full-page",
      description:
        "Full page replaces the route when Published is on. Title and description only keeps the current homepage, privacy policy, and terms. Contact keeps the form. Blog essays stay on the Blog post document until that post is updated.",
    }),
    defineField({
      name: "published",
      title: "Published",
      type: "boolean",
      group: "content",
      description:
        "Off until the founder approves the live page. The website ignores this document while Published is off.",
      initialValue: false,
    }),
    defineField({
      name: "h1",
      title: "Heading",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Page copy",
      type: "blockContent",
      group: "content",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO title",
      type: "string",
      group: "seo",
      description: "Browser title, including the agentomatic wordmark.",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description",
      type: "text",
      group: "seo",
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: "title",
      path: "path",
      published: "published",
    },
    prepare({ title, path, published }) {
      return {
        title,
        subtitle: published ? path : `${path} · unpublished`,
      };
    },
  },
});
