export default function Loading({ ar }: { ar: boolean }) {
  return (
    <div className="route-loading-fallback" role="status" aria-live="polite">
      <div className="route-loading-inner">
        <span className="route-loading-degree">
          212<sup className="degree-unit">°F</sup>
        </span>
        <div className="route-loading-track" aria-hidden="true">
          <span />
        </div>
        <span className="sr-only">{ar ? "جارٍ تحميل الصفحة…" : "Loading page…"}</span>
      </div>
    </div>
  );
}
