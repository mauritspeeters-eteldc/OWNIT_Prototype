/* global React, Icon, Circles, Logo */

// ────────────────────────────────────────────────────────────────────
// Schedule release flow — WeTransfer-style card with steps
// ────────────────────────────────────────────────────────────────────
function ScheduleFlow({ go, onDone }) {
  const [step, setStep] = React.useState(0); // 0 details, 1 calendar, 2 confirm, 3 success
  const [data, setData] = React.useState({
    title: "Chromakopia",
    artist: "Tyler, the Creator",
    feat: "Daniel Caesar",
    featEmail: "daniel@gmail.com",
    producer: "Tyler, the Creator",
    date: new Date(2025, 0, 10),
    time: "1:30 PM",
  });
  const update = (k, v) => setData((d) => ({ ...d, [k]: v }));

  return (
    <>
      <Circles />
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh", display: "grid", placeItems: "center", padding: 40 }}>
        <div className="song-card rise" key={step}>
          {step === 0 && <StepDetails data={data} update={update} next={() => setStep(1)} cancel={() => go("upload")} />}
          {step === 1 && <StepCalendar data={data} update={update} next={() => setStep(2)} back={() => setStep(0)} />}
          {step === 2 && <StepConfirm data={data} next={() => setStep(3)} back={() => setStep(1)} />}
          {step === 3 && <StepDone data={data} onDone={() => { onDone?.(data); go("releases"); }} />}
        </div>
      </div>
    </>
  );
}

function StepHeader({ small, title, sub }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{
        margin: 0,
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: small ? 30 : 36,
        letterSpacing: "-0.02em",
        lineHeight: 1.15,
      }}>{title}</h1>
      {sub && <p style={{ marginTop: 8, marginBottom: 0, color: "var(--text-soft)", fontSize: 15 }}>{sub}</p>}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

function StepDetails({ data, update, next, cancel }) {
  return (
    <>
      <StepHeader title="Song details" sub="Title, artist and features. Include every contributor." />
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 4 }}>
        <Field label="Song title">
          <input className="input" value={data.title} onChange={(e) => update("title", e.target.value)} />
        </Field>
        <Field label="Artist">
          <input className="input" value={data.artist} onChange={(e) => update("artist", e.target.value)} />
        </Field>
        <Field label="Featured artist">
          <input className="input" value={data.feat} placeholder="Name" onChange={(e) => update("feat", e.target.value)} />
        </Field>
        <Field label="Email featured artist">
          <input className="input" value={data.featEmail} placeholder="email@studio.com" onChange={(e) => update("featEmail", e.target.value)} />
        </Field>
        <button style={{
          alignSelf: "flex-start",
          fontSize: 13, color: "var(--blue)", fontWeight: 500,
          padding: "4px 0", background: "none", border: 0, cursor: "pointer",
        }}>+ Add featured artist</button>
        <Field label="Producer">
          <input className="input" value={data.producer} onChange={(e) => update("producer", e.target.value)} />
        </Field>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
        <button className="btn btn-primary btn-xl btn-block" onClick={next}>Schedule release</button>
        <button className="btn btn-ghost btn-block" onClick={cancel}>Back to upload</button>
      </div>
    </>
  );
}

function StepCalendar({ data, update, next, back }) {
  const [view, setView] = React.useState(new Date(data.date.getFullYear(), data.date.getMonth(), 1));
  const monthName = view.toLocaleString("en-US", { month: "long", year: "numeric" });
  const firstDay = (new Date(view.getFullYear(), view.getMonth(), 1).getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const daysInPrev = new Date(view.getFullYear(), view.getMonth(), 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push({ d: daysInPrev - firstDay + 1 + i, dim: true });
  for (let i = 1; i <= daysInMonth; i++) cells.push({ d: i, dim: false });
  while (cells.length % 7 !== 0) cells.push({ d: cells.length - (firstDay + daysInMonth) + 1, dim: true });

  function pick(c) {
    if (c.dim) return;
    const d = new Date(view.getFullYear(), view.getMonth(), c.d);
    update("date", d);
  }
  function shift(n) {
    setView(new Date(view.getFullYear(), view.getMonth() + n, 1));
  }
  const dateStr = data.date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <>
      <StepHeader title="Schedule" sub="Pick a date and time to release." small />
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <input className="input" value={dateStr} readOnly />
        <button className="btn btn-secondary" onClick={() => { update("date", new Date()); setView(new Date()); }}>Today</button>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 4px" }}>
        <button className="btn btn-ghost" onClick={() => shift(-1)} aria-label="Previous month"><Icon name="chevLeft" size={16} /></button>
        <strong style={{ fontSize: 14 }}>{monthName}</strong>
        <button className="btn btn-ghost" onClick={() => shift(1)} aria-label="Next month"><Icon name="chevRight" size={16} /></button>
      </div>

      <div className="cal">
        {["Mo","Tu","We","Th","Fr","Sa","Su"].map((d) => <div key={d} className="cal-h">{d}</div>)}
        {cells.map((c, i) => {
          const sameMonth = !c.dim;
          const sel = sameMonth && data.date.getDate() === c.d && data.date.getMonth() === view.getMonth() && data.date.getFullYear() === view.getFullYear();
          return (
            <div
              key={i}
              className={"cal-d" + (c.dim ? " dim" : "") + (sel ? " sel" : "")}
              onClick={() => pick(c)}
            >{c.d}</div>
          );
        })}
      </div>

      <Field label="Time">
        <select className="input" value={data.time} onChange={(e) => update("time", e.target.value)}>
          {["12:00 AM","9:00 AM","12:00 PM","1:30 PM","3:00 PM","6:00 PM","9:00 PM"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>

      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <button className="btn btn-secondary btn-xl" style={{ flex: 1 }} onClick={back}>Cancel</button>
        <button className="btn btn-primary btn-xl" style={{ flex: 1 }} onClick={next}>Apply</button>
      </div>
    </>
  );
}

function StepConfirm({ data, next, back }) {
  const dateStr = data.date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  return (
    <>
      <StepHeader title="Schedule" sub="Pick a date and time to release." small />
      <div style={{
        marginTop: 4,
        border: "1px solid var(--line)",
        padding: "8px 12px",
        borderRadius: 8,
        display: "flex",
        gap: 16,
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        color: "var(--text-mid)",
      }}>
        <span style={{display:"inline-flex",alignItems:"center",gap:6}}><Icon name="calendar" size={14}/> {dateStr}</span>
        <span style={{display:"inline-flex",alignItems:"center",gap:6}}><Icon name="clock" size={14}/> {data.time}</span>
      </div>

      <div style={{ marginTop: 4 }}>
        <strong style={{ fontSize: 16 }}>{data.title} — {data.artist}</strong>
        <p style={{ display:"flex", alignItems:"center", gap:6, color: "var(--text-soft)", fontSize: 13, marginTop: 6 }}>
          <Icon name="music" size={14} />
          Spotify, Apple Music, Deezer, YouTube Music
          <span style={{
            display:"inline-block", padding:"1px 6px", background:"var(--bg-soft)",
            border:"1px solid var(--line)", borderRadius:999, fontSize:11, color:"var(--text-mid)"
          }}>+4</span>
        </p>
        <p style={{ color: "var(--text-soft)", fontSize: 13, marginTop: 2 }}>
          ft. {data.feat}<br/>Produced by {data.producer}
        </p>
      </div>

      <div style={{ marginTop: "auto", display:"flex", flexDirection:"column", gap: 10 }}>
        <button className="btn btn-primary btn-xl btn-block" onClick={next}>Schedule release</button>
        <button className="btn btn-ghost btn-block" onClick={back}>Edit schedule</button>
      </div>
    </>
  );
}

function StepDone({ data, onDone }) {
  const dateStr = data.date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  return (
    <>
      <StepHeader title="Rock on!" sub="Your next release is scheduled." />
      <div style={{
        margin: "4px auto",
        border: "1px solid var(--line)",
        padding: "8px 12px",
        borderRadius: 8,
        display: "inline-flex",
        gap: 16,
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        color: "var(--text-mid)",
      }}>
        <span style={{display:"inline-flex",alignItems:"center",gap:6}}><Icon name="calendar" size={14}/> {dateStr}</span>
        <span style={{display:"inline-flex",alignItems:"center",gap:6}}><Icon name="clock" size={14}/> {data.time}</span>
      </div>

      <div style={{ margin: "8px auto", textAlign: "center" }}>
        <span style={{
          display:"inline-block", width: 96, height: 96, borderRadius: 999,
          background: "linear-gradient(135deg,#0B6E3D,#0E8A4D)",
          boxShadow:"0 12px 24px rgba(11,110,61,.25)",
          color:"white", fontSize:11, lineHeight:"96px", textAlign:"center",
          fontWeight:600,
        }}>CHROMAKOPIA</span>
        <div style={{ marginTop: 16, fontWeight: 600 }}>{data.title} — {data.artist}</div>
      </div>

      <div style={{ marginTop: "auto", display:"flex", flexDirection:"column", gap: 10 }}>
        <button className="btn btn-secondary btn-xl btn-block">
          Release +
        </button>
        <button className="btn btn-primary btn-xl btn-block" onClick={onDone}>Done</button>
      </div>
    </>
  );
}

window.ScheduleFlow = ScheduleFlow;
