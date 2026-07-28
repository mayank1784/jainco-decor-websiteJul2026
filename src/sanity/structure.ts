import type { StructureResolver } from "sanity/structure";

// Sidebar layout for Sanity Studio (/studio).
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Jainco Decor")
    .items([
      S.documentTypeListItem("category").title("Categories"),
      S.documentTypeListItem("product").title("Products"),
      S.documentTypeListItem("banner").title("Banners"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !["category", "product", "banner"].includes(item.getId()!)
      ),
    ]);
