/* global React, ReactDOM,
   Sidebar, TopBar, TopBarRight, Logo, Circles,
   UploadLanding, ScheduleFlow,
   ReleasesDashboard, ReleaseDetail,
   TimelineScreen, ReleasePlus,
   SettingsScreen, BillingScreen, StreamingScreen,
   SupportChat,
   OWNIT_DATA, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakToggle, TweakSelect */

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#1382E9",
  "background": "soft",
  "circles": "subtle",
  "density": "cozy",
  "card_radius": 16
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(DEFAULTS);
  // route state
  const [route, setRoute] = React.useState("upload");
  const [releaseId, setReleaseId] = React.useState(null);
  const [releaseTab, setReleaseTab] = React.useState("revenue");
  const [toast, setToast] = React.useState(null);
  const [releases, setReleases] = React.useState(OWNIT_DATA.releases);
  const [supportOpen, setSupportOpen] = React.useState(false);

  function go(r) {
    setRoute(r);
    if (r !== "release") setReleaseId(null);
  }
  function openRelease(id, tab = "revenue") {
    setReleaseId(id);
    setReleaseTab(tab);
    setRoute("release");
  }
  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }

  // Apply tweak CSS vars
  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--blue", t.accent);
    // derive 600 / 50
    root.style.setProperty("--blue-600", shade(t.accent, -18));
    root.style.setProperty("--blue-50", tint(t.accent, 0.92));
    document.body.style.background = t.background === "white" ? "#FFFFFF" : "var(--bg-soft)";
    document.body.dataset.circles = t.circles;
  }, [t]);

  const isFullBleed = route === "upload" || route === "schedule";
  const release = releaseId ? releases.find((r) => r.id === releaseId) : null;
  const user = { name: "Tyler, the Creator", cover: "linear-gradient(135deg,#FF7E5F,#FEB47B)" };

  return (
    <div className="app">
      {!isFullBleed && t.circles !== "off" && <Circles />}

      {!isFullBleed && (
        <TopBar route={route === "release" ? "releases" : route} go={go} user={user} />
      )}

      {/* Floating logo on full-bleed routes */}
      {isFullBleed && (
        <>
          <div style={{ position: "fixed", top: 32, left: 40, zIndex: 30 }}>
            <Logo size={32} />
          </div>
          <div style={{ position: "fixed", top: 32, right: 40, zIndex: 30 }}>
            <TopBarRight route={route === "release" ? "releases" : route} go={go} user={user} />
          </div>
        </>
      )}

      {/* Full-bleed routes */}
      {route === "upload"   && <UploadLanding go={go} />}
      {route === "schedule" && <ScheduleFlow go={go} onDone={(d) => showToast(`${d.title} scheduled for ${d.date.toLocaleDateString()}`)} />}

      {/* App routes — sidebar + content share one flex row so their bottoms align */}
      {!isFullBleed && (
        <div className="layout">
          <Sidebar
            route={route === "release" ? "releases" : route}
            go={go}
            releasesCount={releases.length}
            onSupport={() => setSupportOpen((v) => !v)}
            supportOpen={supportOpen}
          />
          {route === "releases" && <ReleasesDashboard go={go} openRelease={openRelease} releases={releases} openUpload={() => go("upload")} />}
          {route === "release"  && <ReleaseDetail go={go} release={release} initialTab={releaseTab} />}
          {route === "timeline" && <TimelineScreen go={go} releases={releases} />}
          {route === "release-plus" && <ReleasePlus go={go} />}
          {route === "settings" && <SettingsScreen />}
          {route === "billing"  && <BillingScreen />}
          {route === "streaming" && <StreamingScreen />}
        </div>
      )}

      {/* Tweaks */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand">
          <TweakColor label="Accent" value={t.accent}
            options={["#1382E9", "#6941C6", "#0EA56C", "#181D27"]}
            onChange={(v) => setTweak("accent", v)} />
        </TweakSection>
        <TweakSection label="Surface">
          <TweakRadio label="Background" value={t.background}
            options={["soft", "white"]}
            onChange={(v) => setTweak("background", v)} />
          <TweakRadio label="Concentric rings" value={t.circles}
            options={["subtle", "off"]}
            onChange={(v) => setTweak("circles", v)} />
        </TweakSection>
      </TweaksPanel>

      {toast && <div className="toast"><Icon name="check" size={14} stroke="white" />{toast}</div>}

      {!isFullBleed && <SupportChat open={supportOpen} onClose={() => setSupportOpen(false)} />}
    </div>
  );
}

function hexToRgb(h) {
  const m = h.replace("#","").match(/.{1,2}/g);
  return m.map((x) => parseInt(x, 16));
}
function shade(hex, pct) {
  const [r,g,b] = hexToRgb(hex);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (pct/100)*255)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
function tint(hex, p) {
  const [r,g,b] = hexToRgb(hex);
  const mix = (v) => Math.round(v + (255 - v) * p);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
