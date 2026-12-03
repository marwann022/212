export type MediaKind = "Photograph" | "Concept" | "Diagram";

export type ProductImage = { src: string; alt: string; kind?: MediaKind };

export function getMediaKind(image: ProductImage): MediaKind {
  if (image.kind) return image.kind;
  if (/diagram|drawing|deck plan|layout|infographic|technical specifications/i.test(image.alt)) return "Diagram";
  if (/Gemini_Generated_Image|Picture\d/i.test(image.src) || /concept|artwork|illustration|visualization/i.test(image.alt)) return "Concept";
  return "Photograph";
}
