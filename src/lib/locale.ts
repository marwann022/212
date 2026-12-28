export type Locale = "en" | "ar";

export function localPath(path: string, locale: Locale) {
  if (locale === "en") return path;
  return "/ar" + path.replace(/^\/(?=$|[?#])/, "");
}

export function basePath(path: string) {
  return path.replace(/^\/ar(?=\/|$)/, "") || "/";
}

export function logicalKey(key: string, rtl: boolean) {
  if (!rtl) return key;
  if (key === "ArrowLeft") return "ArrowRight";
  if (key === "ArrowRight") return "ArrowLeft";
  return key;
}
