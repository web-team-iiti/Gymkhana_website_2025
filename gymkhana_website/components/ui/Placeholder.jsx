// "Media / Image placeholder" from the design system: pale-blue box with an
// image icon and a short label. Swap for a real <img> once photos are ready.
export default function Placeholder({
  label = "Image",
  className = "",
  icon = "image",
  tone = "light",
}) {
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      className={`flex flex-col items-center justify-center gap-2 ${
        dark ? "bg-white/10 text-white/70" : "bg-placeholder text-muted"
      } ${className}`}
    >
      {icon === "video" ? (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="currentColor" stroke="none" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="M3.5 18l5.5-5.5 4 4 2.5-2.5 5 5" />
        </svg>
      )}
      <span className="text-xs tracking-wide">{label}</span>
    </div>
  );
}
