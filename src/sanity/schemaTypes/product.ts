import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Product name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (r) => r.required(),
    }),
    // Rich-text description (Portable Text) — replaces the old HTML strings.
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alt text" }],
        },
      ],
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text (SEO)",
          type: "string",
          validation: (r) => r.required(),
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "gallery",
      title: "Gallery images",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alt text" }],
        },
      ],
    }),
    defineField({
      name: "lowerPrice",
      title: "Price — from (₹)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "upperPrice",
      title: "Price — to (₹)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    // Variation axes shown on the catalogue (e.g. size, type, thickness).
    defineField({
      name: "variantOptions",
      title: "Variation options",
      type: "array",
      of: [
        defineField({
          name: "option",
          type: "object",
          fields: [
            { name: "name", title: "Axis (e.g. size)", type: "string" },
            {
              name: "values",
              title: "Values",
              type: "array",
              of: [{ type: "string" }],
            },
          ],
          preview: {
            select: { title: "name", subtitle: "values" },
          },
        }),
      ],
    }),
    // Honesty guardrail (brief §7): manufactured vs imported/curated.
    defineField({
      name: "origin",
      title: "Origin",
      type: "string",
      options: {
        list: [
          { title: "Manufactured in-house", value: "manufactured" },
          { title: "Imported / curated (quality-tested)", value: "imported" },
        ],
        layout: "radio",
      },
      initialValue: "manufactured",
    }),
    defineField({
      name: "featured",
      title: "Featured on homepage",
      type: "boolean",
      initialValue: false,
    }),
    // SEO overrides (optional; fall back to title/description).
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: "metaTitle", title: "Meta title", type: "string" },
        {
          name: "metaDescription",
          title: "Meta description",
          type: "text",
          rows: 2,
        },
      ],
    }),
    defineField({
      name: "legacyId",
      title: "Legacy Firestore id",
      type: "string",
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category.title",
      media: "mainImage",
    },
  },
});
