/* global React */
// ────────────────────────────────────────────────────────────────────
// DSP brand logos — recognizable marks for streaming services.
// Each renders a rounded brand-color tile with a white glyph.
// ────────────────────────────────────────────────────────────────────
function DspLogo({ name, size = 40 }) {
  const radius = size * 0.28;
  const tile = (bg, children, pad = 0) => (
    <span style={{
      width: size, height: size, borderRadius: radius,
      background: bg, display: "grid", placeItems: "center",
      flexShrink: 0, overflow: "hidden",
    }}>
      <svg width={size - pad} height={size - pad} viewBox="0 0 24 24" style={{ display: "block" }}>
        {children}
      </svg>
    </span>
  );

  switch (name) {
    case "Spotify":
      return tile("#1ED760", (
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path d="M5.5 9.2c4.2-1.2 9-0.7 12.8 1.6" strokeWidth="2.1" />
          <path d="M6.4 12.6c3.5-1 7.4-0.6 10.6 1.3" strokeWidth="1.8" />
          <path d="M7.2 15.8c2.8-0.8 5.9-0.5 8.4 1" strokeWidth="1.5" />
        </g>
      ));

    case "Apple Music":
      return tile("linear-gradient(160deg,#FB5C74,#FA233B)", (
        <path fill="#fff" d="M16.4 5.6 9.9 7.05a.8.8 0 0 0-.62.78v6.36a2.1 2.1 0 1 0 1.3 1.95V10.3l5.2-1.16v3.9a2.1 2.1 0 1 0 1.3 1.95V6.38a.8.8 0 0 0-.98-.78Z" />
      ));

    case "YouTube Music":
      return tile("#FF0000", (
        <g>
          <circle cx="12" cy="12" r="6.4" fill="none" stroke="#fff" strokeWidth="1.5" />
          <path d="M10.4 9.2 15 12l-4.6 2.8Z" fill="#fff" />
        </g>
      ));

    case "Deezer":
      return tile("#1A1A22", (
        <g>
          <rect x="4"  y="14.5" width="3.4" height="2.2" rx="0.4" fill="#40E0D0" />
          <rect x="8.3" y="14.5" width="3.4" height="2.2" rx="0.4" fill="#FF0092" />
          <rect x="12.6" y="14.5" width="3.4" height="2.2" rx="0.4" fill="#FFE000" />
          <rect x="16.9" y="14.5" width="3.4" height="2.2" rx="0.4" fill="#00C7F2" />
          <rect x="8.3" y="11.4" width="3.4" height="2.2" rx="0.4" fill="#FFA800" />
          <rect x="12.6" y="11.4" width="3.4" height="2.2" rx="0.4" fill="#A238FF" />
          <rect x="16.9" y="11.4" width="3.4" height="2.2" rx="0.4" fill="#FF0092" />
          <rect x="12.6" y="8.3" width="3.4" height="2.2" rx="0.4" fill="#40E0D0" />
          <rect x="16.9" y="8.3" width="3.4" height="2.2" rx="0.4" fill="#FFE000" />
          <rect x="16.9" y="5.2" width="3.4" height="2.2" rx="0.4" fill="#FF6200" />
        </g>
      ));

    case "Tidal":
      return tile("#0A0A0A", (
        <g fill="#fff">
          <path d="M5 8 7.3 5.7 9.6 8 7.3 10.3Z" />
          <path d="M9.7 8 12 5.7 14.3 8 12 10.3Z" />
          <path d="M14.4 8 16.7 5.7 19 8 16.7 10.3Z" />
          <path d="M9.7 12.3 12 10l2.3 2.3L12 14.6Z" />
        </g>
      ));

    case "Amazon Music":
      return tile("#00A8E1", (
        <g>
          <path fill="#fff" d="M15.6 6.4 10.2 7.6a.7.7 0 0 0-.55.68v4.9a1.85 1.85 0 1 0 1.2 1.73V9.5l4-.9v2.8a1.85 1.85 0 1 0 1.2 1.73V7.1a.7.7 0 0 0-.85-.7Z" />
          <path fill="#fff" d="M6.5 17.3c2.9 1.7 6.6 1.7 9.4-.1.25-.16.5.15.28.36-1.4 1.3-3.4 2-5.3 1.9-1.7 0-3.4-.6-4.7-1.7-.2-.18 0-.5.3-.36Z" />
        </g>
      ));

    default:
      return tile("#717680", (
        <path d="M9 18V5l9-2v13" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ));
  }
}

window.DspLogo = DspLogo;
