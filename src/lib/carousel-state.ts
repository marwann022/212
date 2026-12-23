export interface SavedCarouselState {
  slug: string;
  scrollY?: number;
  restoreFocus?: boolean;
}

export interface TabKeyResult {
  nextIndex: number;
  handled: boolean;
  keepCurrent?: boolean;
}

/**
 * Resolves the initial active index for the product carousel:
 * 1. Explicit validated `?product=<slug>` query param (e.g. from "All products" or direct link)
 * 2. Fallback to saved sessionStorage state (e.g. browser Back)
 * 3. Default to index 0
 */
export function resolveCarouselIndex(
  querySlug: string | null | undefined,
  savedState: SavedCarouselState | null | undefined,
  validSlugs: readonly string[],
): { index: number; source: "query" | "saved" | "default"; restoreScrollY?: number; restoreFocus: boolean } {
  if (querySlug) {
    const queryIdx = validSlugs.indexOf(querySlug);
    if (queryIdx >= 0) {
      return { index: queryIdx, source: "query", restoreFocus: false };
    }
  }
  if (savedState?.slug) {
    const savedIdx = validSlugs.indexOf(savedState.slug);
    if (savedIdx >= 0) {
      return {
        index: savedIdx,
        source: "saved",
        restoreScrollY: typeof savedState.scrollY === "number" && savedState.scrollY > 0 ? savedState.scrollY : undefined,
        restoreFocus: Boolean(savedState.restoreFocus),
      };
    }
  }
  return { index: 0, source: "default", restoreFocus: false };
}

/**
 * Resolves roving-tabindex keyboard interactions inside the product selector tablist.
 * Keeps ArrowLeft/ArrowRight wraparound, Home/End, and Enter/Space preserving focus/selection.
 */
export function resolveTabKeyAction(key: string, currentIndex: number, count: number): TabKeyResult {
  if (count <= 0) return { nextIndex: 0, handled: false };
  switch (key) {
    case "ArrowRight":
      return { nextIndex: (currentIndex + 1) % count, handled: true };
    case "ArrowLeft":
      return { nextIndex: (currentIndex - 1 + count) % count, handled: true };
    case "Home":
      return { nextIndex: 0, handled: true };
    case "End":
      return { nextIndex: count - 1, handled: true };
    case "Enter":
    case " ":
      return { nextIndex: currentIndex, handled: true, keepCurrent: true };
    default:
      return { nextIndex: currentIndex, handled: false };
  }
}

export function parseSavedCarouselState(raw: string | null): SavedCarouselState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedCarouselState>;
    if (typeof parsed.slug !== "string" || !parsed.slug) return null;
    return {
      slug: parsed.slug,
      scrollY: typeof parsed.scrollY === "number" ? parsed.scrollY : undefined,
      restoreFocus: Boolean(parsed.restoreFocus),
    };
  } catch {
    return null;
  }
}
