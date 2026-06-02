/* global React, Icon */
// ────────────────────────────────────────────────────────────────────
// Support chat — slides up from the bottom-right.
// ────────────────────────────────────────────────────────────────────
const SUPPORT_KEY = "ownit_support_chat";

const CANNED = [
  "Thanks for reaching out! A specialist will jump in shortly. In the meantime, is this about a payout, an upload, or a scheduled release?",
  "Got it — I can help with that. Could you share the release title so I can pull it up?",
  "Perfect, I'm looking into it now. You'll see an update on your dashboard within a few minutes.",
  "Happy to help with anything else! Your music, your rules. 🎧",
];

const QUICK = ["Payout question", "Upload failed", "Reschedule a release", "Connect a platform"];

function SupportChat({ open, onClose }) {
  const [messages, setMessages] = React.useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SUPPORT_KEY) || "null");
      if (saved && saved.length) return saved;
    } catch (e) {}
    return [
      { from: "agent", text: "Hi Tyler 👋 You're chatting with OWNIT Support. How can we help today?", time: nowTime() },
    ];
  });
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [replyIdx, setReplyIdx] = React.useState(0);
  const scrollRef = React.useRef(null);
  const inputRef = React.useRef(null);

  React.useEffect(() => {
    try { localStorage.setItem(SUPPORT_KEY, JSON.stringify(messages)); } catch (e) {}
  }, [messages]);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing, open]);

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  function send(text) {
    const t = (text ?? input).trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "me", text: t, time: nowTime() }]);
    setInput("");
    setTyping(true);
    const reply = CANNED[Math.min(replyIdx, CANNED.length - 1)];
    setReplyIdx((i) => i + 1);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "agent", text: reply, time: nowTime() }]);
    }, 1100 + Math.random() * 700);
  }

  function reset() {
    const init = [{ from: "agent", text: "Hi Tyler 👋 You're chatting with OWNIT Support. How can we help today?", time: nowTime() }];
    setMessages(init);
    setReplyIdx(0);
  }

  return (
    <div className={"support-chat" + (open ? " open" : "")} aria-hidden={!open}>
      {/* Header */}
      <div className="sc-head">
        <div className="sc-head-l">
          <span className="sc-avatar">
            <span className="sc-avatar-dot" />
          </span>
          <div>
            <div className="sc-title">OWNIT Support</div>
            <div className="sc-sub"><span className="sc-online-dot" /> Online · replies in a few min</div>
          </div>
        </div>
        <div className="sc-head-actions">
          <button className="sc-icon-btn" onClick={reset} title="New conversation" aria-label="New conversation">
            <Icon name="plus" size={16} />
          </button>
          <button className="sc-icon-btn" onClick={onClose} title="Minimize" aria-label="Close support chat">
            <Icon name="minus" size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="sc-body" ref={scrollRef}>
        <div className="sc-daydiv"><span>Today</span></div>
        {messages.map((m, i) => (
          <div key={i} className={"sc-row " + (m.from === "me" ? "me" : "agent")}>
            {m.from === "agent" && <span className="sc-bubble-avatar" />}
            <div className="sc-bubble-wrap">
              <div className={"sc-bubble " + m.from}>{m.text}</div>
              <div className="sc-time">{m.time}</div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="sc-row agent">
            <span className="sc-bubble-avatar" />
            <div className="sc-bubble agent sc-typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        {/* Quick replies — only before the user has said anything */}
        {messages.filter((m) => m.from === "me").length === 0 && !typing && (
          <div className="sc-quick">
            {QUICK.map((q) => (
              <button key={q} className="sc-chip" onClick={() => send(q)}>{q}</button>
            ))}
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        className="sc-composer"
        onSubmit={(e) => { e.preventDefault(); send(); }}
      >
        <button type="button" className="sc-icon-btn" tabIndex={-1} aria-label="Attach">
          <Icon name="paperclip" size={18} stroke="var(--text-faint)" />
        </button>
        <input
          ref={inputRef}
          className="sc-input"
          placeholder="Write a message…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className={"sc-send" + (input.trim() ? " active" : "")} aria-label="Send">
          <Icon name="send" size={16} stroke="white" />
        </button>
      </form>
    </div>
  );
}

function nowTime() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

window.SupportChat = SupportChat;
