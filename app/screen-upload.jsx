/* global React, Icon, Circles, Logo */
const { useState: useStateUp, useEffect: useEffectUp, useRef: useRefUp } = React;

// ────────────────────────────────────────────────────────────────────
// Upload landing — WeTransfer-style centered card
// States: idle → uploading → done → schedule flow
// ────────────────────────────────────────────────────────────────────
function UploadLanding({ go }) {
  const [state, setState] = useStateUp("idle"); // idle | uploading | done
  const [progress, setProgress] = useStateUp(0);
  const [filename, setFilename] = useStateUp("Chromakopia.wav");
  const fileRef = useRefUp(null);

  function start(name) {
    if (name) setFilename(name);
    setState("uploading");
    setProgress(0);
  }
  useEffectUp(() => {
    if (state !== "uploading") return;
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 9 + 3;
      if (p >= 100) {
        p = 100;
        setProgress(100);
        clearInterval(id);
        setTimeout(() => setState("done"), 350);
      } else {
        setProgress(p);
      }
    }, 220);
    return () => clearInterval(id);
  }, [state]);

  function reset() { setState("idle"); setProgress(0); }

  return (
    <>
      <Circles />
      <div style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 40,
      }}>
        <div className="song-card rise">
          {/* Header */}
          <div style={{ textAlign: "center" }}>
            <h1 style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: 40,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--text)",
            }}>
              {state === "idle" && "Upload music"}
              {state === "uploading" && "Uploading"}
              {state === "done" && "Completed"}
            </h1>
            <p style={{
              marginTop: 12, marginBottom: 0,
              color: "var(--text-soft)",
              fontSize: 15,
              lineHeight: "22px",
            }}>
              {state === "idle"
                ? <>Distribute independently.<br/>Drop your song or album.</>
                : state === "uploading"
                  ? <>Sending <strong style={{color:"var(--text)"}}>{filename}</strong>…<br/>This usually takes a few seconds.</>
                  : <>Your file is uploaded.<br/>Add details to schedule the release.</>}
            </p>
          </div>

          {/* Drop core */}
          <div className="drop-ring" style={{ margin: "16px auto 12px" }}>
            {state === "idle" && (
              <button
                className="core"
                onClick={() => fileRef.current?.click()}
                aria-label="Select file"
                style={{border:0}}
              >
                <Icon name="download" size={36} stroke="white" />
              </button>
            )}
            {state === "uploading" && (
              <div className="uploading-bar" style={{ "--p": progress }}>
                <span>{Math.round(progress)}%</span>
              </div>
            )}
            {state === "done" && (
              <div className="core" style={{ background: "#0EA56C" }}>
                <Icon name="check" size={40} stroke="white" />
              </div>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="audio/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) start(f.name);
            }}
          />

          {/* Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: "auto" }}>
            {state === "idle" && (
              <>
                <button className="btn btn-primary btn-xl btn-block" onClick={() => fileRef.current?.click()}>
                  Select file
                </button>
                <button className="btn btn-secondary btn-xl btn-block" onClick={() => start("Chromakopia.wav")}>
                  Try a demo upload
                </button>
              </>
            )}
            {state === "uploading" && (
              <>
                <button className="btn btn-secondary btn-xl btn-block" disabled style={{opacity:.7}}>
                  Uploading…
                </button>
                <button className="btn btn-ghost btn-block" onClick={reset}>Cancel</button>
              </>
            )}
            {state === "done" && (
              <>
                <button className="btn btn-primary btn-xl btn-block" onClick={() => go("schedule")}>
                  Song details
                </button>
                <button className="btn btn-secondary btn-xl btn-block" onClick={reset}>
                  Upload another
                </button>
              </>
            )}
          </div>

          {/* Brand corner */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
            <Logo size={24} />
            <span style={{ fontSize: 12, color: "var(--text-faint)" }}>WAV · FLAC · MP3 up to 250 MB</span>
          </div>
        </div>
      </div>
    </>
  );
}

window.UploadLanding = UploadLanding;
