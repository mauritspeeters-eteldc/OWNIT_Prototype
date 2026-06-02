/* global React, Icon, OWNIT_DATA, ServiceChip, SVC */

function fmtN(n) { return n.toLocaleString("en-US"); }
function fmt$(n) { return "$" + n.toLocaleString("en-US"); }
window.fmtN = fmtN;
window.fmt$ = fmt$;

// ────────────────────────────────────────────────────────────────────
// Releases dashboard — table of all uploads
// ────────────────────────────────────────────────────────────────────
function ReleasesDashboard({ go, openRelease, releases, openUpload }) {
  const [sort, setSort] = React.useState({ key: "date", dir: "desc" });
  const [hovered, setHovered] = React.useState(null);

  const sorted = React.useMemo(() => {
    const arr = [...releases];
    arr.sort((a, b) => {
      let av = a[sort.key], bv = b[sort.key];
      if (sort.key === "date") { av = new Date(a.date).getTime(); bv = new Date(b.date).getTime(); }
      if (typeof av === "string") return sort.dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return sort.dir === "asc" ? av - bv : bv - av;
    });
    return arr;
  }, [releases, sort]);

  function toggleSort(key) {
    setSort((s) => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" });
  }

  return (
    <div className="main">
      <div className="card rise" style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", borderBottom: "1px solid var(--line)" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>All releases</h2>
              <span className="badge">{releases.length} items</span>
            </div>
            <p style={{ marginTop: 4, marginBottom: 0, color: "var(--text-soft)", fontSize: 14 }}>
              An overview of all your independently released music.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-secondary">
              <Icon name="download" size={14} /> Download overview
            </button>
            <button className="btn btn-primary" onClick={openUpload}>
              <Icon name="plus" size={14} /> Upload music
            </button>
          </div>
        </div>

        <div className="has-scroll" style={{ maxHeight: "calc(100vh - 260px)" }}>
        <table className="table">
          <thead>
            <tr>
              <SortHead label="Name" k="name" sort={sort} on={toggleSort} />
              <th>Credits</th>
              <SortHead label="Release date" k="date" sort={sort} on={toggleSort} />
              <SortHead label="Total streams" k="streams" sort={sort} on={toggleSort} align="right" />
              <SortHead label="Total revenue" k="revenue" sort={sort} on={toggleSort} align="right" />
              <th>Streaming services</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r, i) => (
              <tr key={r.id}
                  onMouseEnter={() => setHovered(r.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => openRelease(r.id)}
                  style={{ cursor: "pointer" }}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="cover" style={{ background: r.cover }} />
                    <div>
                      <div style={{ fontWeight: 600 }}>{r.name}</div>
                      <div style={{ color: "var(--text-soft)", fontSize: 12 }}>{r.type}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge badge-green" style={{ cursor: "pointer" }} onClick={(e) => { e.stopPropagation(); openRelease(r.id, "credits"); }}>
                    Credits
                  </span>
                </td>
                <td style={{ color: "var(--text-mid)" }}>{r.date}</td>
                <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmtN(r.streams)}</td>
                <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{fmt$(r.revenue)}</td>
                <td>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {r.services.slice(0,2).map((s) => <ServiceChip key={s} name={s} />)}
                    {r.services.length > 2 && (
                      <span className="svc-chip" style={{ background: "var(--bg-soft)" }}>+{r.services.length - 2}</span>
                    )}
                  </div>
                </td>
                <td style={{ width: 36, textAlign: "right" }}>
                  <span style={{ color: hovered === r.id ? "var(--text)" : "var(--text-faint)" }}>
                    <Icon name="chevRight" size={16} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>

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
    </div>
  );
}

function SortHead({ label, k, sort, on, align }) {
  const active = sort.key === k;
  return (
    <th style={{ textAlign: align || "left" }}>
      <button className="sort" onClick={() => on(k)} style={{ background: "none", border: 0, color: "inherit", font: "inherit", cursor: "pointer", display:"inline-flex", alignItems:"center", gap:4 }}>
        {label}
        <span style={{ display: "inline-flex", flexDirection: "column", lineHeight: 0, opacity: active ? 1 : 0.4 }}>
          <Icon name="chevUp" size={10} stroke={active && sort.dir === "asc" ? "var(--text)" : "var(--text-faint)"} />
          <Icon name="chevDown" size={10} stroke={active && sort.dir === "desc" ? "var(--text)" : "var(--text-faint)"} />
        </span>
      </button>
    </th>
  );
}

window.ReleasesDashboard = ReleasesDashboard;
