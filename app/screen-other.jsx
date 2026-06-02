/* global React, Icon, OWNIT_DATA, SVC, fmtN */

// ────────────────────────────────────────────────────────────────────
// Timeline — clean list of releases, click to choose where to stream
// ────────────────────────────────────────────────────────────────────
function TimelineScreen({ go, releases }) {
  const [chosen, setChosen] = React.useState(null); // release id

  return (
    <div className="main">
      <div className="card rise" style={{ padding: 0, position: "relative" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)" }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Timeline</h2>
          <p style={{ marginTop: 4, marginBottom: 0, color: "var(--text-soft)", fontSize: 14 }}>
            Every release, ever. Click a track to listen.
          </p>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Artist</th>
              <th>Type</th>
              <th></th>
              <th>Release date</th>
              <th style={{ textAlign: "right" }}>Total streams</th>
              <th style={{ textAlign: "right" }}>Stream</th>
            </tr>
          </thead>
          <tbody>
            {releases.map((r) => (
              <tr key={r.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="cover" style={{ background: r.cover }} />
                    {r.name}
                  </div>
                </td>
                <td style={{ color: "var(--text-mid)" }}>{r.artist}</td>
                <td><span className="badge">{r.type}</span></td>
                <td></td>
                <td style={{ color: "var(--text-mid)" }}>{r.date}</td>
                <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmtN(r.streams)}</td>
                <td style={{ textAlign: "right" }}>
                  <button
                    className="btn btn-secondary"
                    style={{ padding: "6px 8px", borderRadius: 999 }}
                    onClick={() => setChosen(r)}
                    aria-label="Stream"
                  >
                    <Icon name="play" size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination — same style as other pages */}
        <div style={{ height: 73, padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--line)" }}>
          <button className="btn btn-secondary"><Icon name="arrowLeft" size={14} /> Previous</button>
          <div style={{ display: "flex", gap: 4 }}>
            {[1,2,3].map((p) => (
              <button key={p} className="btn btn-ghost" style={{ minWidth: 40, padding: "8px 12px", background: p === 1 ? "var(--bg-soft)" : "transparent", fontWeight: p === 1 ? 600 : 400 }}>{p}</button>
            ))}
            <span style={{ alignSelf: "center", color: "var(--text-faint)", padding: "0 8px" }}>…</span>
          </div>
          <button className="btn btn-secondary">Next <Icon name="arrowRight" size={14} /></button>
        </div>
      </div>

      {chosen && (
        <div className="modal-backdrop" onClick={() => setChosen(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 360 }}>
            <div style={{ padding: "24px 24px 16px", textAlign: "center" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap: 8 }}>
                <span className="cover" style={{ background: chosen.cover }} />
                <span style={{ fontWeight: 600, fontSize: 16 }}>{chosen.name}</span>
                <span className="badge">{chosen.type}</span>
              </div>
              <div style={{ color: "var(--text-soft)", fontSize: 13, marginTop: 4 }}>{chosen.date}</div>
            </div>
            <div style={{ padding: "0 16px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
              {chosen.services.map((s) => (
                <button key={s} className="btn btn-secondary btn-lg" style={{ justifyContent: "flex-start", gap: 12 }}>
                  <DspLogo name={s} size={28} />
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{s}</span>
                  <Icon name="arrowRight" size={16} stroke="var(--text-faint)" style={{ marginLeft: "auto" }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────
// Release+ — pricing for boosted promotion
// ────────────────────────────────────────────────────────────────────
function ReleasePlus({ go }) {
  const plans = [
    {
      name: "Social", price: "$499", popular: false,
      benefits: ["Reach +1,000 relevant creators on TikTok, Instagram and Substack", "Basic reporting and analytics"]
    },
    {
      name: "Social & Radio", price: "$1499", popular: true,
      benefits: ["Reach +1,000 relevant creators on TikTok, Instagram and Substack", "Get plugged at 100 relevant radio stations", "Basic reporting and analytics"]
    },
    {
      name: "Social, Radio & Video", price: "$3999", popular: false,
      benefits: ["Reach +1,000 relevant creators on TikTok, Instagram and Substack", "Get plugged at 100 relevant radio stations", "A custom lyric video based on your prompts"]
    },
  ];
  return (
    <div className="main">
      <div className="card rise" style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display:"flex", alignItems:"center", gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Release +</h2>
            <span className="badge badge-blue">Boost</span>
          </div>
          <p style={{ marginTop: 4, marginBottom: 0, color: "var(--text-soft)", fontSize: 14 }}>
            Promote your music beyond your own channels. Pay once, recoup from streams.
          </p>
        </div>
        <div style={{ padding: 24, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {plans.map((p, i) => (
            <div key={p.name} className={"rise rise-" + (i+1)} style={{
              border: p.popular ? "2px solid var(--blue)" : "1px solid var(--line)",
              borderRadius: 16,
              padding: 24,
              background: "white",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              boxShadow: p.popular ? "0 4px 16px rgba(19,130,233,.12)" : "none",
            }}>
              <div style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 48,
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}>{p.price}</div>
              <div style={{ marginTop: 8, fontWeight: 600 }}>{p.name}</div>
              <div style={{ color: "var(--text-soft)", fontSize: 13 }}>Billed or recouped*</div>
              <ul style={{ listStyle: "none", padding: 0, margin: "16px 0", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                {p.benefits.map((b) => (
                  <li key={b} style={{ display: "flex", gap: 8, fontSize: 14, color: "var(--text-mid)" }}>
                    <span style={{ color: "var(--green-text)", marginTop: 1 }}><Icon name="check" size={16} stroke="var(--green-text)" /></span>
                    {b}
                  </li>
                ))}
              </ul>
              {p.popular && (
                <span className="badge badge-blue" style={{ position: "absolute", top: 16, right: 16 }}>Popular</span>
              )}
              <button className={"btn btn-block btn-lg " + (p.popular ? "btn-primary" : "btn-secondary")}>
                Get started
              </button>
            </div>
          ))}
        </div>
        <div style={{ padding: "0 24px 20px", fontSize: 12, color: "var(--text-faint)" }}>
          * Recouped from your next 12 months of streaming revenue. You only pay if you don't earn it back.
        </div>
      </div>
    </div>
  );
}

window.TimelineScreen = TimelineScreen;
window.ReleasePlus = ReleasePlus;
