/* global React */
const { useState, useEffect, useRef, useMemo } = React;

// ────────────────────────────────────────────────────────────────────
// ICONS (lucide-style stroked)
// ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, stroke = "currentColor", className }) => {
  const s = { width: size, height: size };
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke, strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round",
    className,
  };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></>,
    settings: <><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></>,
    billing: <><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
    music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
    megaphone: <><path d="m3 11 18-5v12L3 14v-3Z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>,
    gauge: <><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></>,
    chevDown: <path d="m6 9 6 6 6-6" />,
    chevUp: <path d="m18 15-6-6-6 6" />,
    chevRight: <path d="m9 18 6-6-6-6" />,
    chevLeft: <path d="m15 18-6-6 6-6" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
    arrowLeft: <><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></>,
    play: <polygon points="6 4 20 12 6 20 6 4" />,
    pause: <><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></>,
    dollar: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
    bolt: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    check: <polyline points="20 6 9 17 4 12" />,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
    chat: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />,
    x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
    info: <><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></>,
    sparkle: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></>,
    trending: <><polyline points="3 17 9 11 13 15 21 7" /><polyline points="14 7 21 7 21 14" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    minus: <line x1="5" y1="12" x2="19" y2="12" />,
    smile: <><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></>,
    paperclip: <path d="M21.4 11.05 12.25 20.2a5 5 0 0 1-7.07-7.07l9.19-9.19a3 3 0 0 1 4.24 4.24l-9.2 9.19a1 1 0 0 1-1.41-1.41l8.49-8.49" />,
  };
  return <svg {...props} style={s}>{paths[name]}</svg>;
};

// ────────────────────────────────────────────────────────────────────
// SHARED PIECES
// ────────────────────────────────────────────────────────────────────
function Circles() {
  // Subtle concentric circles backdrop (WeTransfer-inspired)
  const rings = Array.from({ length: 16 }, (_, i) => i + 1);
  return (
    <div className="backdrop">
      <svg viewBox="-700 -700 1400 1400">
        {rings.map((r) => (
          <circle key={r} cx="0" cy="0" r={r * 70} fill="none" stroke="rgba(10,13,18,0.04)" strokeWidth="1" />
        ))}
      </svg>
    </div>
  );
}

function Logo({ size = 28, label = true }) {
  return (
    <span className="logo" style={{ fontSize: size > 24 ? 20 : 18 }}>
      <PitchforkMark size={size} />
      {label && <span>ownit</span>}
    </span>
  );
}

function Avatar({ initials = "TC", src }) {
  if (src) return <span className="cover" style={{ background: src }} />;
  return <span className="avatar">{initials}</span>;
}

// OWNIT pitchfork glyph in the glassy logo-mark tile
function PitchforkMark({ size = 18 }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size }}>
      <svg viewBox="0 0 18 21" style={{ width: size * 0.5, height: size * 0.6, display: "block" }} fill="#181817">
        <path d="M 15.296 0 C 14.711 0 14.237 0.448 14.237 1 L 14.237 8.205 C 14.237 11.019 11.888 13.308 8.999 13.308 C 6.111 13.308 3.762 11.019 3.762 8.205 L 3.762 1 C 3.762 0.448 3.288 0 2.703 0 L 1.059 0 C 0.474 0 0 0.448 0 1 L 0 8.205 C 0 12.018 2.609 15.26 6.211 16.384 C 6.68 16.531 7.025 16.93 7.025 17.396 L 7.025 20 C 7.025 20.552 7.499 21 8.084 21 L 9.916 21 C 10.501 21 10.975 20.552 10.975 20 L 10.975 17.396 C 10.975 16.93 11.32 16.531 11.789 16.384 C 15.391 15.26 18 12.018 18 8.205 L 18 1 C 18 0.448 17.526 0 16.941 0 L 15.296 0 Z" />
      </svg>
    </span>
  );
}

// Service color dots
const SVC = {
  Spotify: "#1DB954",
  "Apple Music": "#FA243C",
  "YouTube Music": "#FF0000",
  Deezer: "#9F4DFF",
  Tidal: "#000000",
  Amazon: "#1399FF",
};

function ServiceChip({ name }) {
  return (
    <span className="svc-chip">
      <span className="svc-dot" style={{ background: SVC[name] || "#888" }} />
      {name}
    </span>
  );
}

// ────────────────────────────────────────────────────────────────────
// CHROME (topbar + sidebar)
// ────────────────────────────────────────────────────────────────────
function TopBarRight({ route, go, user }) {
  return (
    <div className="pill-group">
      <button className={"pill" + (route === "releases" ? " is-active" : "")} onClick={() => go("releases")}>Releases</button>
      <button className="pill">Legal</button>
      <button className="pill" style={{paddingRight: 6}}>
        {user.name}
        <span className="cover" style={{ width: 22, height: 22, background: user.cover }} />
      </button>
    </div>
  );
}

function TopBar({ route, go, user }) {
  return (
    <div className="topbar">
      <div className="pill-group">
        <button className={"pill" + (route === "timeline" ? " is-active" : "")} onClick={() => go("timeline")}>
          <PitchforkMark size={18} />
          Timeline
        </button>
      </div>
      <TopBarRight route={route} go={go} user={user} />
    </div>
  );
}

function Sidebar({ route, go, releasesCount, onSupport, supportOpen }) {
  const items = [
    { id: "settings", label: "Settings", icon: "settings" },
    { id: "billing", label: "Billing", icon: "billing" },
    { id: "streaming", label: "Connected streaming", icon: "music" },
    { id: "release-plus", label: "Release +", icon: "megaphone", hasPlus: true },
    { id: "releases", label: "Dashboard", icon: "gauge", badge: releasesCount },
  ];
  return (
    <aside className="sidebar">
      <div className="search">
        <Icon name="search" size={14} />
        <input placeholder="Search" />
      </div>
      <div className="nav">
        {items.map((it) => (
          <button
            key={it.id}
            className={"nav-item" + (route === it.id ? " is-active" : "")}
            onClick={() => go(it.id)}
          >
            <span className="nav-l">
              <Icon name={it.icon} />
              {it.label}
            </span>
            {typeof it.badge !== "undefined" ? (
              <span className="nav-badge">
                {it.badge}
                <Icon name="chevDown" size={12} />
              </span>
            ) : (
              <Icon name="chevDown" size={12} stroke="var(--text-faint)" />
            )}
          </button>
        ))}
      </div>
      <div className="sidebar-foot">
        <button
          className={"support-btn" + (supportOpen ? " is-open" : "")}
          onClick={onSupport}
        >
          <Icon name="chat" size={14} /> Support
        </button>
        <span className="dot-online">Online</span>
      </div>
    </aside>
  );
}

window.Icon = Icon;
window.Circles = Circles;
window.Logo = Logo;
window.Avatar = Avatar;
window.ServiceChip = ServiceChip;
window.TopBar = TopBar;
window.TopBarRight = TopBarRight;
window.Sidebar = Sidebar;
window.SVC = SVC;
