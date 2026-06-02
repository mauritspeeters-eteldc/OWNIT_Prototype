/* global React, Icon, OWNIT_DATA, ServiceChip, SVC, fmt$, fmtN */

// ────────────────────────────────────────────────────────────────────
// Release detail — Revenue / Streams / Credits tabs
// ────────────────────────────────────────────────────────────────────
function ReleaseDetail({ go, release, initialTab = "revenue" }) {
  const [tab, setTab] = React.useState(initialTab);
  const [period, setPeriod] = React.useState("12 months");
  const [activeKpi, setActiveKpi] = React.useState("revenue");

  if (!release) return null;
  const tracks = release.tracks || [];

  return (
    <div className="main" key={release.id}>
      {/* Header */}
      <div className="card rise" style={{ padding: 24, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button className="btn btn-ghost" onClick={() => go("releases")}>
            <Icon name="arrowLeft" size={16} /> All releases
          </button>
          <div style={{ width: 1, height: 24, background: "var(--line)" }} />
          <span className="cover" style={{ background: release.cover, width: 40, height: 40, borderRadius: 8 }} />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{release.name}</h2>
              <span className="badge">{release.type}</span>
            </div>
            <div style={{ color: "var(--text-soft)", fontSize: 13, marginTop: 2 }}>{release.artist} · {release.date}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-secondary"><Icon name="download" size={14}/> Download overview</button>
          <button className="btn btn-secondary"><Icon name="play" size={14}/> Listen</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div className="tabs">
          {[
            { id: "revenue", label: "Revenue", icon: "dollar" },
            { id: "streams", label: "Streams", icon: "play" },
            { id: "credits", label: "Credits", icon: "info" },
          ].map((t) => (
            <button key={t.id} className={"tab" + (tab === t.id ? " is-active" : "")} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={12} /> {t.label}
            </button>
          ))}
        </div>
        <div className="tabs">
          {["12 months","30 days","7 days","24 hours"].map((p) => (
            <button key={p} className={"tab" + (period === p ? " is-active" : "")} onClick={() => setPeriod(p)}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {tab === "revenue" && (
          <>
            <KpiCard
              icon="dollar"
              active={activeKpi === "revenue"}
              onClick={() => setActiveKpi("revenue")}
              label="Total revenue"
              value={fmt$(release.revenue)}
              delta={{ pos: true, v: "8.4%" }}
            />
            <KpiCard
              icon="music"
              label="Top streaming service"
              value="Spotify"
              valueColor="#1DB954"
              delta={{ pos: true, v: "5.2%" }}
            />
          </>
        )}
        {tab === "streams" && (
          <>
            <KpiCard icon="play" active={activeKpi === "streams"} onClick={() => setActiveKpi("streams")}
                     label="Total streams" value={fmtN(release.streams)} delta={{ pos: true, v: "12.1%" }} />
            <KpiCard icon="globe" label="Top region" value="United States" delta={{ pos: true, v: "2.4%" }} />
          </>
        )}
        {tab === "credits" && (
          <>
            <KpiCard icon="info" active label="Tracks" value={String(tracks.length || release.type === "Album" ? 14 : 1)} />
            <KpiCard icon="sparkle" label="Contributors" value="6" />
          </>
        )}
      </div>

      {/* Net revenue trend (revenue tab) */}
      {tab === "revenue" && (
        <div className="card rise rise-1" style={{ padding: 24, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, color: "var(--text-soft)" }}>Net revenue <Icon name="info" size={12} /></div>
              <div style={{ display:"flex", alignItems:"baseline", gap:8, marginTop:4 }}>
                <span style={{ fontFamily:"var(--font-display)", fontSize: 34, fontWeight: 500, letterSpacing:"-0.01em" }}>$900,529</span>
                <span className="kpi-delta"><Icon name="chevUp" size={10}/> 20.2%</span>
              </div>
            </div>
            <div className="tabs">
              {["Net","Gross"].map((m, i) => (
                <button key={m} className={"tab" + (i === 0 ? " is-active" : "")}>{m}</button>
              ))}
            </div>
          </div>
          <RevenueChart />
        </div>
      )}

      {/* Per-song table */}
      {tab !== "credits" && (
        <div className="card rise rise-2" style={{ padding: 0 }}>
          <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--line)" }}>
            <div style={{ fontWeight: 600 }}>
              {tab === "revenue" ? "Total revenue per song" : "Total streams per song"}
            </div>
            <div className="search" style={{ background: "white", border: "1px solid var(--line-strong)", padding: "6px 10px", minWidth: 220 }}>
              <Icon name="search" size={14} />
              <input placeholder="Search" />
              <span style={{ fontSize: 11, color: "var(--text-faint)", padding: "1px 5px", background: "var(--bg-soft)", border: "1px solid var(--line)", borderRadius: 4 }}>⌘K</span>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 50 }}>#</th>
                <th>Song</th>
                <th>Performed by</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>{tab === "revenue" ? "Amount" : "Streams"}</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {tracks.map((t) => (
                <TrackRow key={t.n} t={t} release={release} mode={tab} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Credits */}
      {tab === "credits" && (
        <div className="card rise rise-2" style={{ padding: 0 }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", fontWeight: 600 }}>Track credits</div>
          <div>
            {tracks.map((t) => <CreditsRow key={t.n} t={t} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({ icon, label, value, valueColor, delta, active, onClick }) {
  return (
    <div className={"kpi-card" + (active ? " is-active" : "")} onClick={onClick}>
      <div className="kpi-card-label">
        <span className="ico"><Icon name={icon} size={14} /></span> {label}
      </div>
      <div className="kpi-value">
        <span style={{ color: valueColor || "var(--text)" }}>{value}</span>
        {delta && (
          <span className={"kpi-delta" + (delta.pos ? "" : " neg")}>
            <Icon name={delta.pos ? "chevUp" : "chevDown"} size={10} /> {delta.v}
          </span>
        )}
      </div>
    </div>
  );
}

function RevenueChart() {
  // SVG line chart from OWNIT_DATA.trend
  const data = OWNIT_DATA.trend;
  const months = OWNIT_DATA.months;
  const W = 900, H = 200, pad = { l: 50, r: 20, t: 20, b: 28 };
  const min = Math.min(...data) * 0.9;
  const max = Math.max(...data) * 1.05;
  const x = (i) => pad.l + (i / (data.length - 1)) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const path = data.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = path + ` L ${x(data.length - 1)} ${H - pad.b} L ${x(0)} ${H - pad.b} Z`;

  return (
    <div style={{ marginTop: 16 }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 220 }}>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1382E9" stopOpacity=".22" />
            <stop offset="1" stopColor="#1382E9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* gridlines */}
        {[0,0.25,0.5,0.75,1].map((t) => {
          const yv = pad.t + t * (H - pad.t - pad.b);
          const val = max - t * (max - min);
          return (
            <g key={t}>
              <line x1={pad.l} y1={yv} x2={W - pad.r} y2={yv} stroke="rgba(0,0,0,0.06)" strokeDasharray="2 4" />
              <text x={pad.l - 8} y={yv + 3} fontSize="10" textAnchor="end" fill="var(--text-faint)">${Math.round(val/1000)}k</text>
            </g>
          );
        })}
        <path d={area} fill="url(#g)" />
        <path d={path} fill="none" stroke="#1382E9" strokeWidth="2" />
        {data.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r="3" fill="white" stroke="#1382E9" strokeWidth="2" />
        ))}
        {months.map((m, i) => (
          <text key={m} x={x(i)} y={H - 8} fontSize="10" textAnchor="middle" fill="var(--text-soft)">{m}</text>
        ))}
      </svg>
    </div>
  );
}

function TrackRow({ t, release, mode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <tr style={{ cursor: "pointer" }} onClick={() => setOpen(!open)}>
        <td style={{ color: "var(--text-faint)" }}>{t.n}</td>
        <td>
          <div style={{ fontWeight: 600 }}>{t.title}</div>
          {t.feat && <div style={{ fontSize: 12, color: "var(--text-soft)" }}>{t.feat}</div>}
        </td>
        <td style={{ color: "var(--text-mid)", fontSize: 13 }}>{release.artist}{t.feat ? `, ${t.feat.replace(/feat\.|ft\./i, "").trim()}` : ""}</td>
        <td style={{ color: "var(--text-mid)" }}>{release.date}</td>
        <td><span className="badge badge-green">Paid</span></td>
        <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
          {mode === "revenue" ? fmt$(t.revenue) : fmtN(t.streams)}
        </td>
        <td style={{ textAlign: "right" }}>
          <Icon name={open ? "chevUp" : "chevDown"} size={14} stroke="var(--text-faint)" />
        </td>
      </tr>
      {open && t.perPlatform && (
        <tr>
          <td colSpan={7} style={{ background: "var(--bg-soft)", padding: 0 }}>
            <div style={{ padding: "16px 24px 16px 88px" }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                {mode === "revenue" ? "Revenue per streaming platform" : "Streams per streaming platform"}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
                {t.perPlatform.map((p, i) => (
                  <div key={p.svc} style={{ padding: "10px 12px", background: "white", borderRadius: 8, border: "1px solid var(--line)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-soft)" }}>
                      <span className="svc-dot" style={{ background: SVC[p.svc] }} />
                      <span style={{ color: "var(--text-faint)" }}>{i+1}.</span>
                      {p.svc}
                    </div>
                    <div style={{ marginTop: 6, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
                      {mode === "revenue" ? fmt$(p.rev) : fmtN(p.streams)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

function CreditsRow({ t }) {
  const [open, setOpen] = React.useState(t.n === 1);
  if (!t.credits) return (
    <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "space-between", color: "var(--text-mid)" }}>
      <div><span style={{ color: "var(--text-faint)", marginRight: 12 }}>{t.n}</span>{t.title}</div>
      <Icon name="chevDown" size={14} stroke="var(--text-faint)" />
    </div>
  );
  return (
    <div style={{ borderBottom: "1px solid var(--line)" }}>
      <div style={{ padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }} onClick={() => setOpen(!open)}>
        <div><span style={{ color: "var(--text-faint)", marginRight: 12 }}>{t.n}</span><strong>{t.title}</strong> {t.feat && <span style={{ color: "var(--text-soft)" }}>{t.feat}</span>}</div>
        <Icon name={open ? "chevUp" : "chevDown"} size={14} stroke="var(--text-faint)" />
      </div>
      {open && (
        <div style={{ padding: "0 24px 18px 56px", display: "grid", gridTemplateColumns: "120px 1fr", rowGap: 4, columnGap: 16, fontSize: 13 }}>
          <span style={{ color: "var(--text-soft)" }}>Performed by</span><span>{t.credits.performed}</span>
          <span style={{ color: "var(--text-soft)" }}>Written by</span><span>{t.credits.written}</span>
          <span style={{ color: "var(--text-soft)" }}>Produced by</span><span>{t.credits.produced}</span>
        </div>
      )}
    </div>
  );
}

window.ReleaseDetail = ReleaseDetail;
