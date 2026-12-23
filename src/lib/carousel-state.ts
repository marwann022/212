export interface SavedCarouselState {
  entryId: string;
  slug: string;
  scrollY?: number;
  restoreFocus?: boolean;
}

export interface TabKeyResult {
  nextIndex: number;
  handled: boolean;
  keepCurrent?: boolean;
}

export interface ResolveCarouselOptions {
  querySlug: string | null | undefined;
  savedState: SavedCarouselState | null | undefined;
  currentEntryId: string | null | undefined;
  validSlugs: readonly string[];
  isReload?: boolean;
}

export interface ResolvedCarouselState {
  index: number;
  source: "return" | "query" | "default";
  restoreScrollY?: number;
  restoreFocus: boolean;
}

export const HISTORY_ENTRY_KEY = "__carouselEntryId";

/**
 * Resolves the active index and restoration behavior for the product carousel:
 * 1. Return to the originating catalogue history entry (entryId matches savedState.entryId)
 *    wins even when a `?product=` query is present, restoring selection, scroll, and one-shot focus.
 * 2. Fresh explicit `?product=<slug>` link (new history entry) wins over unrelated stored state
 *    and never steals focus.
 * 3. Default to index 0 (bare `/products` or invalid slug) without stealing focus.
 */
export function resolveCarouselIndex({
  querySlug,
  savedState,
  currentEntryId,
  validSlugs,
  isReload = false,
}: ResolveCarouselOptions): ResolvedCarouselState {
  if (currentEntryId && savedState?.entryId && savedState.entryId === currentEntryId) {
    const savedIdx = validSlugs.indexOf(savedState.slug);
    if (savedIdx >= 0) {
      return {
        index: savedIdx,
        source: "return",
        restoreScrollY:
          typeof savedState.scrollY === "number" && savedState.scrollY > 0
            ? savedState.scrollY
            : undefined,
        restoreFocus: !isReload && Boolean(savedState.restoreFocus),
      };
    }
  }

  if (querySlug) {
    const queryIdx = validSlugs.indexOf(querySlug);
    if (queryIdx >= 0) {
      return { index: queryIdx, source: "query", restoreFocus: false };
    }
  }

  return { index: 0, source: "default", restoreFocus: false };
}

/**
 * Updates an existing `?product=` query parameter to match the current selection,
 * preserving unrelated query parameters and hash. Returns `null` for bare `/products`
 * (no `product` parameter present) or when already in sync.
 */
export function buildSyncedProductUrl(
  pathname: string,
  search: string,
  hash: string,
  nextSlug: string,
): string | null {
  const params = new URLSearchParams(search);
  if (!params.has("product")) return null;
  if (params.get("product") === nextSlug) return null;
  params.set("product", nextSlug);
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}${hash}`;
}

/**
 * Builds a history state payload for `window.history.replaceState` that preserves
 * custom state while omitting Next.js internal router keys (`__NA`, `_N`,
 * `__PRIVATE_NEXTJS_INTERNALS_TREE`) so Next.js's patched `replaceState` copies
 * its router internals and keeps `useSearchParams()` synchronized.
 */
export function buildHistoryStateWithEntryId(
  currentState: unknown,
  entryId: string,
): Record<string, unknown> {
  const next: Record<string, unknown> = {};
  if (currentState && typeof currentState === "object" && !Array.isArray(currentState)) {
    for (const [key, value] of Object.entries(currentState as Record<string, unknown>)) {
      if (key === "__NA" || key === "_N" || key === "__PRIVATE_NEXTJS_INTERNALS_TREE") continue;
      next[key] = value;
    }
  }
  next[HISTORY_ENTRY_KEY] = entryId;
  return next;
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
    if (typeof parsed.entryId !== "string" || !parsed.entryId) return null;
    if (typeof parsed.slug !== "string" || !parsed.slug) return null;
    return {
      entryId: parsed.entryId,
      slug: parsed.slug,
      scrollY: typeof parsed.scrollY === "number" ? parsed.scrollY : undefined,
      restoreFocus: Boolean(parsed.restoreFocus),
    };
  } catch {
    return null;
  }
}
