import type { StructureResolver } from "sanity/structure";

const pageSets = [
  ["Batch 1", "batch-1"],
  ["Batch 2", "batch-2"],
  ["Batch 3", "batch-3"],
  ["Features and guides", "features-and-guides"],
  ["Live and company", "live-and-company"],
] as const;

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Agentomatic content")
    .items([
      S.listItem()
        .title("Website pages")
        .child(
          S.list()
            .title("Website pages")
            .items([
              S.listItem()
                .title("All pages")
                .schemaType("marketingPage")
                .child(
                  S.documentTypeList("marketingPage")
                    .title("All pages")
                    .defaultOrdering([{ field: "path", direction: "asc" }])
                ),
              S.divider(),
              ...pageSets.map(([title, group]) =>
                S.listItem()
                  .title(title)
                  .schemaType("marketingPage")
                  .child(
                    S.documentList()
                      .title(title)
                      .schemaType("marketingPage")
                      .filter('_type == "marketingPage" && group == $group')
                      .params({ group })
                      .defaultOrdering([{ field: "path", direction: "asc" }])
                  )
              ),
            ])
        ),
      S.listItem()
        .title("Blog posts")
        .schemaType("post")
        .child(
          S.documentTypeList("post")
            .title("Blog posts")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
    ]);
