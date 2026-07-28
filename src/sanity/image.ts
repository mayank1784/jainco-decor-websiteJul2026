import createImageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

// urlFor(source).width(800).format('webp').url()
export const urlFor = (source: Image) => builder.image(source);
