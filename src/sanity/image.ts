import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

// urlFor(source).width(800).format('webp').url()
export const urlFor = (source: SanityImageSource) => builder.image(source);
