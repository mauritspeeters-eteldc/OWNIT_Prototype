/* global React, Icon, ServiceChip, SVC */

function StubScreen({ title, sub, icon, items }) {
  return (
    <div className="main">
      <div className="card rise" style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{
              width: 32, height: 32, borderRadius: 8,
              background: "var(--bg-soft)", border: "1px solid var(--line)",
              display: "grid", placeItems: "center",
            }}>
              <Icon name={icon} size={16} />
            </span>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{title}</h2>
              <p style={{ marginTop: 2, marginBottom: 0, color: "var(--text-soft)", fontSize: 14 }}>{sub}</p>
            </div>
          </div>
        </div>
        <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          {items}
        </div>
      </div>
    </div>
  );
}

function SettingsScreen() {
  return (
    <StubScreen
      title="Settings"
      sub="Account, branding, payouts and notifications."
      icon="settings"
      items={
        <>
          <Row label="Artist name" value="Tyler, the Creator" />
          <Row label="Email" value="tyler@golfwang.com" />
          <Row label="Default release time" value="1:30 PM" />
          <Row label="Payout currency" value="USD" />
          <Row label="Two-factor authentication" value="Enabled" badge="green" />
        </>
      }
    />
  );
}

function BillingScreen() {
  return (
    <StubScreen
      title="Billing"
      sub="Manage your subscription, invoices and payout details."
      icon="billing"
      items={
        <>
          <Row label="Current plan" value="Pro · $19/mo" badge="blue" />
          <Row label="Payout account" value="Stripe · •••• 4242" />
          <Row label="Next invoice" value="Feb 14, 2026" />
          <Row label="Total earned (lifetime)" value="$1,284,930" />
          <Row label="Tax documents" value="Download 2024 1099" link />
        </>
      }
    />
  );
}

function StreamingScreen() {
  const svcs = [
    { name: "Spotify", state: "Connected", id: "tyler-the-creator" },
    { name: "Apple Music", state: "Connected", id: "tyler-the-creator" },
    { name: "YouTube Music", state: "Connected", id: "tylerthecreator" },
    { name: "Deezer", state: "Connected", id: "tylerthecreator" },
    { name: "Tidal", state: "Disconnected", id: "—" },
    { name: "Amazon Music", state: "Disconnected", id: "—" },
  ];
  return (
    <StubScreen
      title="Connected streaming"
      sub="Where your music goes when you hit release."
      icon="music"
      items={svcs.map((s) => (
        <div key={s.name} style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 16px",
          border: "1px solid var(--line)", borderRadius: 12, background: "white",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <DspLogo name={s.name} size={40} />
            <div>
              <div style={{ fontWeight: 600 }}>{s.name}</div>
              <div style={{ color: "var(--text-soft)", fontSize: 12 }}>{s.id}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className={"badge " + (s.state === "Connected" ? "badge-green" : "")}>{s.state}</span>
            <button className="btn btn-secondary" style={{ padding: "6px 12px" }}>
              {s.state === "Connected" ? "Manage" : "Connect"}
            </button>
          </div>
        </div>
      ))}
    />
  );
}

function Row({ label, value, badge, link }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 16px", border: "1px solid var(--line)", borderRadius: 12, background: "white",
    }}>
      <span style={{ color: "var(--text-soft)", fontSize: 14 }}>{label}</span>
      <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
        {badge ? <span className={"badge badge-" + badge}>{value}</span> : <span style={{ fontWeight: 500 }}>{value}</span>}
        {link && <Icon name="arrowRight" size={14} stroke="var(--text-faint)" />}
      </span>
    </div>
  );
}

window.SettingsScreen = SettingsScreen;
window.BillingScreen = BillingScreen;
window.StreamingScreen = StreamingScreen;
