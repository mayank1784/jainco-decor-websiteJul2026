// Lightweight GROQ tag — keeps the `groq`...`` syntax with no next-sanity dependency.
// (A GROQ query is just a string; this tag only concatenates.)
const groq = (strings: TemplateStringsArray, ...values: unknown[]) =>
  strings.reduce(
    (out, s, i) => out + s + (i < values.length ? String(values[i]) : ""),
    ""
  );

const CARD = `_id, title, "slug": slug.current, mainImage, lowerPrice, upperPrice, origin`;

// Homepage: categories (with counts) + a featured strip.
export const homeQuery = groq`{
  "categories": *[_type == "category"] | order(order asc){
    _id, title, "slug": slug.current, description, image,
    "count": count(*[_type == "product" && references(^._id)])
  },
  "featured": *[_type == "product"] | order(featured desc, lowerPrice desc)[0...6]{ ${CARD} }
}`;

// /categories index
export const allCategoriesQuery = groq`*[_type == "category"] | order(order asc){
  _id, title, "slug": slug.current, description, image,
  "count": count(*[_type == "product" && references(^._id)])
}`;

// /categories/[slug]
export const categoryBySlugQuery = groq`*[_type == "category" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, description, image,
  "products": *[_type == "product" && references(^._id)] | order(title asc){
    ${CARD}, "sizes": variantOptions[name == "size"][0].values
  }
}`;

// /products/[slug]
export const productBySlugQuery = groq`*[_type == "product" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, description, mainImage, gallery,
  lowerPrice, upperPrice, origin, variantOptions, seo,
  "category": category->{ title, "slug": slug.current },
  "related": *[_type == "product" && references(^.category._ref) && _id != ^._id][0...4]{ ${CARD} }
}`;

// Lightweight list of all products for client-side search.
export const allProductsQuery = groq`*[_type == "product"] | order(title asc){
  ${CARD}, "category": category->title
}`;

// generateStaticParams
export const allCategorySlugsQuery = groq`*[_type == "category" && defined(slug.current)].slug.current`;
export const allProductSlugsQuery = groq`*[_type == "product" && defined(slug.current)].slug.current`;
