// ===== components.jsx =====
/* global React */
// ============================================
// Shared components: icons, nav, primitives
// ============================================

// Tiny inline-SVG icon set — Lucide-style strokes.
const Icon = ({ name, size = 16, stroke = 1.6, className }) => {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor", strokeWidth: stroke,
    strokeLinecap: "round", strokeLinejoin: "round", className,
  };
  const paths = {
    arrow:       <path d="M5 12h14M13 5l7 7-7 7" />,
    plus:        <path d="M12 5v14M5 12h14" />,
    check:       <path d="M5 12l5 5L20 7" />,
    x:           <path d="M6 6l12 12M18 6L6 18" />,
    chevron:     <path d="M9 6l6 6-6 6" />,
    chevronDown: <path d="M6 9l6 6 6-6" />,
    search:      (<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>),
    home:        <path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
    grid:        (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>),
    book:        <path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z M4 16a4 4 0 0 1 4-4h12" />,
    user:        (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" /></>),
    star:        <path d="M12 3l2.7 6 6.3.6-4.8 4.3 1.5 6.4L12 17l-5.7 3.3L7.8 14 3 9.6 9.3 9z" />,
    flame:       <path d="M12 3c1 4 4 5 4 9a4 4 0 1 1-8 0c0-2 1-3 2-4-.5 2 .5 3 2 3 .5-3-1-5 0-8z" />,
    clock:       (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
    bell:        <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5zM10 20a2 2 0 1 0 4 0" />,
    target:      (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>),
    layers:      <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 18l9 5 9-5" />,
    server:      (<><rect x="3" y="4" width="18" height="7" rx="1.5" /><rect x="3" y="13" width="18" height="7" rx="1.5" /><circle cx="7" cy="7.5" r=".5" fill="currentColor" /><circle cx="7" cy="16.5" r=".5" fill="currentColor" /></>),
    db:          (<><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></>),
    code:        <path d="M9 8l-5 4 5 4M15 8l5 4-5 4M14 4l-4 16" />,
    api:         <path d="M9 17l-6-6 6-6M15 7l6 6-6 6M14 4l-4 16" />,
    diagram:     (<><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="9" y="15" width="6" height="6" rx="1" /><path d="M6 9v3h12v-3M12 12v3" /></>),
    boltZap:     <path d="M13 3L4 14h7l-1 7 9-11h-7z" />,
    shield:      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
    eye:         (<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></>),
    alert:       (<><path d="M12 3l10 18H2zM12 10v5" /><circle cx="12" cy="18" r=".7" fill="currentColor" /></>),
    git:         (<><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="12" r="2.5" /><path d="M6 8.5v7M8.5 6h2.5a3 3 0 0 1 3 3v3M15.5 13c-1 .5-2 1.5-2 3v1.5" /></>),
    play:        <path d="M7 4l13 8-13 8z" />,
    save:        <path d="M5 4h11l4 4v12H5zM8 4v6h8V4M8 20v-6h8v6" />,
    sparkles:    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z" />,
    arrowUp:     <path d="M12 19V5M5 12l7-7 7 7" />,
    filter:      <path d="M3 4h18l-7 9v6l-4 2v-8z" />,
    settings:    (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>),
    logout:      <path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h13" />,
    google:      (<><path d="M21.6 12.2c0-.7 0-1.3-.2-2H12v3.8h5.4c-.2 1.2-.9 2.2-2 2.9v2.4h3.2c1.9-1.7 3-4.3 3-7.1z" fill="#4285F4" stroke="none" /><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.4c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3v2.6C4.7 19.8 8.1 22 12 22z" fill="#34A853" stroke="none" /><path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.3H3a10 10 0 0 0 0 9z" fill="#FBBC04" stroke="none" /><path d="M12 5.8c1.5 0 2.8.5 3.8 1.5L18.6 4.5C16.9 3 14.7 2 12 2 8.1 2 4.7 4.2 3 7.3l3.4 2.7C7.2 7.6 9.4 5.8 12 5.8z" fill="#EA4335" stroke="none" /></>),
    github:      <path d="M12 2C6.5 2 2 6.6 2 12.3c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9 9 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5 4-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2z" fill="currentColor" stroke="none" />,
    download:    <path d="M12 3v13M6 11l6 6 6-6M5 21h14" />,
    share:       (<><circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="M8.5 10.5l7-3M8.5 13.5l7 3" /></>),
    pin:         <path d="M12 3a5 5 0 0 0-5 5v4l-3 3h16l-3-3V8a5 5 0 0 0-5-5zM12 17v5" />,
    edit:        <path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4" />,
    queue:       (<><rect x="3" y="6" width="5" height="12" rx="1" /><rect x="9.5" y="6" width="5" height="12" rx="1" /><rect x="16" y="6" width="5" height="12" rx="1" /></>),
  };
  return <svg {...common}>{paths[name] || <circle cx="12" cy="12" r="6" />}</svg>;
};

// Top navigation bar
const TopNav = ({ route, setRoute }) => {
  const links = [
    { id: "dashboard",  label: "Dashboard",  icon: "home" },
    { id: "challenges", label: "Challenges", icon: "target" },
    { id: "editor",     label: "Solution",   icon: "code" },
    { id: "library",    label: "Library",    icon: "book" },
    { id: "profile",    label: "Profile",    icon: "user" },
  ];
  return (
    <nav className="topnav">
      <button className="topnav__brand" onClick={() => setRoute("dashboard")} style={{background: "none", border: 0, color: "inherit", padding: 0}}>
        <span className="logo" />
        <span>SysDesign</span>
        <small>v1.0</small>
      </button>
      <div className="topnav__links">
        {links.map(l => (
          <button
            key={l.id}
            className={"topnav__link " + (route === l.id ? "active" : "")}
            onClick={() => setRoute(l.id)}
          >{l.label}</button>
        ))}
      </div>
      <div className="topnav__spacer" />
      <div className="topnav__right">
        <div className="search">
          <Icon name="search" size={14} />
          <input placeholder="Tìm challenge, giải pháp, khái niệm..." />
          <kbd>⌘K</kbd>
        </div>
        <button className="btn btn--icon btn--ghost" title="Notifications">
          <Icon name="bell" size={16} />
        </button>
        <div className="avatar" title="An Nguyen">AN</div>
      </div>
    </nav>
  );
};

// Small status pill helper
const Status = ({ kind, children }) => {
  const cls = {
    new: "badge badge--blue badge--dot",
    doing: "badge badge--amber badge--dot",
    done: "badge badge--green badge--dot",
    locked: "badge badge--dot",
  }[kind] || "badge";
  return <span className={cls}>{children}</span>;
};

const LevelChip = ({ level }) => {
  const k = level.toLowerCase();
  return <span className={"level level--" + k}>{level}</span>;
};

// Mini sparkline (svg)
const Spark = ({ data = [3,5,4,6,8,7,9,11,9,12,14,13,16] }) => {
  const max = Math.max(...data); const min = Math.min(...data);
  const w = 120, h = 36, pad = 2;
  const pts = data.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (data.length - 1);
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    return [x, y];
  });
  const d = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = d + ` L${w - pad} ${h - pad} L${pad} ${h - pad} Z`;
  return (
    <svg width={w} height={h} style={{display:"block"}}>
      <defs>
        <linearGradient id="sparkfill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.7 0.165 250 / 0.4)" />
          <stop offset="100%" stopColor="oklch(0.7 0.165 250 / 0)" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sparkfill)" />
      <path d={d} fill="none" stroke="oklch(0.78 0.175 250)" strokeWidth="1.5" />
    </svg>
  );
};

// Heatmap (26 weeks)
const Heatmap = () => {
  // deterministic pseudo-random pattern
  const cells = [];
  for (let i = 0; i < 26 * 7; i++) {
    const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const v = Math.abs(r);
    let cls = "";
    if (v > 0.85) cls = "l4";
    else if (v > 0.65) cls = "l3";
    else if (v > 0.42) cls = "l2";
    else if (v > 0.25) cls = "l1";
    cells.push(<i key={i} className={cls} />);
  }
  return <div className="heatmap">{cells}</div>;
};

Object.assign(window, { Icon, TopNav, Status, LevelChip, Spark, Heatmap });


// ===== screens.jsx =====
/* global React, Icon, Status, LevelChip, Spark, Heatmap */
// ============================================
// Screens
// ============================================
const { useState } = React;

// ---------- helpers ----------
const CodeBlock = ({ html }) => (
  <div className="codeblock" dangerouslySetInnerHTML={{ __html: html }} />
);

// ---------- mock data ----------
const WEEKLY = {
  id: "w26",
  title: "Thiết kế hệ thống Rút Gọn URL (URL Shortener)",
  blurb: "Xây dựng một dịch vụ rút gọn URL như bit.ly: hỗ trợ 100M URL/ngày, đảm bảo độ trễ p99 < 50ms, có khả năng phân tích lượt click theo thời gian thực.",
  level: "Junior",
  due: "5 ngày",
  reward: "+120 XP",
};

const STATS = [
  { k: "Bài đã giải",     v: "47",   d: "+6 tuần này",  icon: "check" },
  { k: "Điểm trung bình", v: "82.4", d: "+2.1",          icon: "star" },
  { k: "Streak",          v: "12",   d: "ngày liên tục", icon: "flame" },
  { k: "Xếp hạng",        v: "#138", d: "+24",           icon: "arrowUp" },
];

const CHALLENGES = [
  { id: 1, title: "Rút Gọn URL", desc: "Service biến URL dài thành mã ngắn 7 ký tự, hỗ trợ 100M req/ngày.", level: "Junior", glyph: "/u", tags: ["Cache", "ID Gen", "Sharding"], status: "doing", time: "60 phút", attempts: 1284 },
  { id: 2, title: "News Feed", desc: "Feed cá nhân hoá realtime cho 100M người dùng — fan-out, ranking.", level: "Middle", glyph: "/f", tags: ["Pub/Sub", "Ranking", "Cache"], status: "new", time: "90 phút", attempts: 942 },
  { id: 3, title: "Rate Limiter phân tán", desc: "Giới hạn request API trên cụm gateway với độ chính xác cao.", level: "Middle", glyph: "/r", tags: ["Redis", "Token Bucket"], status: "new", time: "75 phút", attempts: 610 },
  { id: 4, title: "Hệ thống Thông Báo", desc: "Push, email, SMS — đa kênh, có retry, có dedup, ưu tiên theo độ khẩn.", level: "Junior", glyph: "/n", tags: ["Queue", "Retry"], status: "done", time: "60 phút", attempts: 1730 },
  { id: 5, title: "Tìm Kiếm Toàn Văn", desc: "Search engine cho tài liệu kỹ thuật, gợi ý từ khoá, sửa lỗi chính tả.", level: "Senior", glyph: "/s", tags: ["Inverted Index", "Ranking"], status: "new", time: "120 phút", attempts: 384 },
  { id: 6, title: "Đăng Ký / Đăng Nhập", desc: "OAuth, refresh token, password reset — bài cơ bản cho fresher.", level: "Fresher", glyph: "/a", tags: ["Auth", "Security"], status: "done", time: "45 phút", attempts: 3120 },
  { id: 7, title: "Web Crawler", desc: "Crawler phân tán, lịch sự với robots.txt, tránh trùng lặp ở mức exabytes.", level: "Senior", glyph: "/c", tags: ["BFS", "Bloom Filter"], status: "new", time: "150 phút", attempts: 218 },
  { id: 8, title: "Chat 1-1 & Group", desc: "Tin nhắn realtime, presence, read receipts, lịch sử có thể tìm kiếm.", level: "Middle", glyph: "/c", tags: ["WebSocket", "Sharded DB"], status: "doing", time: "90 phút", attempts: 805 },
];

const FRS = [
  { num: "FR-01", title: "Tạo mã ngắn", body: "Người dùng nhập URL dài, hệ thống trả về mã 7 ký tự duy nhất." },
  { num: "FR-02", title: "Chuyển hướng", body: "Khi truy cập mã ngắn, hệ thống redirect 301/302 về URL gốc." },
  { num: "FR-03", title: "Tuỳ chỉnh alias", body: "Cho phép người dùng đặt alias tự chọn (nếu chưa tồn tại)." },
  { num: "FR-04", title: "Hạn sử dụng", body: "Người dùng có thể đặt thời hạn cho mã ngắn." },
  { num: "FR-05", title: "Phân tích click", body: "Đếm số lượt click, thiết bị, vị trí, referrer." },
];

const NFRS = [
  { num: "NFR-01", title: "Độ trễ",       body: "Redirect p99 < 50ms.",                     v: "p99 < 50ms" },
  { num: "NFR-02", title: "Khả dụng",     body: "99.99% uptime — tối đa 52 phút downtime/năm.", v: "99.99%" },
  { num: "NFR-03", title: "Mở rộng",      body: "100M URL mới/ngày, 10B click/tháng.",     v: "100M/day" },
  { num: "NFR-04", title: "Bảo mật",      body: "Chống abuse: chặn URL độc, rate limit IP.", v: "Rate-limited" },
];

const SRS = [
  { k: "DAU",                    v: "10M" },
  { k: "Read : Write",           v: "100 : 1" },
  { k: "Storage / năm",          v: "~36 TB" },
  { k: "Bandwidth peak",         v: "~5 Gbps" },
  { k: "Cache hit target",       v: "≥ 95%" },
];

// =====================================================
// AUTH
// =====================================================
const AuthScreen = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  return (
    <div className="auth" data-screen-label="01 Auth">
      <div className="auth__hero">
        <div className="grid-bg" />
        <div>
          <div className="kicker" style={{marginBottom: 14}}>SYSDESIGN · PRACTICE PLATFORM</div>
          <h1>Luyện System Design <br/><span className="gradient">như một staff engineer.</span></h1>
          <p>Mỗi tuần một bài toán mới. Trình bày FRs, NFRs, vẽ kiến trúc, thiết kế API và schema — nhận phản hồi từ AI và cộng đồng.</p>
        </div>
        <div className="col" style={{gap: 8, color: "var(--fg-muted)", fontSize: 13}}>
          <div className="row" style={{gap: 10}}>
            <Icon name="check" size={14} className="" /> Bài toán phân theo cấp độ Fresher → Senior
          </div>
          <div className="row" style={{gap: 10}}>
            <Icon name="check" size={14} /> Canvas vẽ diagram tích hợp, xuất Mermaid / PNG
          </div>
          <div className="row" style={{gap: 10}}>
            <Icon name="check" size={14} /> Thư viện 200+ giải pháp mẫu từ kỹ sư senior
          </div>
        </div>
      </div>

      <div className="auth__form">
        <div className="auth__form-inner">
          <div className="auth__switch">
            <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Đăng nhập</button>
            <button className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>Tạo tài khoản</button>
          </div>

          <div className="oauth-row">
            <button className="oauth-btn"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M21.6 12.2c0-.7 0-1.3-.2-2H12v3.8h5.4c-.2 1.2-.9 2.2-2 2.9v2.4h3.2c1.9-1.7 3-4.3 3-7.1z" fill="#4285F4"/><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.4c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3v2.6C4.7 19.8 8.1 22 12 22z" fill="#34A853"/><path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.3H3a10 10 0 0 0 0 9z" fill="#FBBC04"/><path d="M12 5.8c1.5 0 2.8.5 3.8 1.5L18.6 4.5C16.9 3 14.7 2 12 2 8.1 2 4.7 4.2 3 7.3l3.4 2.7C7.2 7.6 9.4 5.8 12 5.8z" fill="#EA4335"/></svg> Google</button>
            <button className="oauth-btn"><Icon name="github" size={16} /> GitHub</button>
          </div>

          <div className="divider-or">HOẶC DÙNG EMAIL</div>

          <div className="col" style={{gap: 14}}>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" placeholder="ban@congty.com" defaultValue="an.nguyen@gmail.com" />
            </div>
            <div>
              <label className="label">Mật khẩu</label>
              <input className="input" type="password" placeholder="••••••••" defaultValue="password123" />
            </div>
            {mode === "signup" && (
              <div>
                <label className="label">Cấp độ kinh nghiệm</label>
                <select className="select" defaultValue="Junior">
                  <option>Fresher</option>
                  <option>Junior</option>
                  <option>Middle</option>
                  <option>Senior</option>
                </select>
              </div>
            )}
            <div className="row" style={{justifyContent: "space-between", fontSize: 12.5, color: "var(--fg-muted)"}}>
              <label className="row" style={{gap: 6}}>
                <input type="checkbox" defaultChecked /> Ghi nhớ tôi
              </label>
              {mode === "login" && <a style={{color: "var(--accent-strong)"}}>Quên mật khẩu?</a>}
            </div>
            <button className="btn btn--primary btn--lg" style={{justifyContent: "center"}} onClick={onLogin}>
              {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"} <Icon name="arrow" size={14} />
            </button>
            <p className="faint" style={{textAlign: "center", fontSize: 12}}>
              Bằng việc đăng nhập, bạn đồng ý với <a style={{color: "var(--fg-muted)"}}>Điều khoản</a> &amp; <a style={{color: "var(--fg-muted)"}}>Chính sách bảo mật</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// DASHBOARD
// =====================================================
const Dashboard = ({ setRoute }) => (
  <div className="page" data-screen-label="02 Dashboard">
    <div className="page__head">
      <div>
        <div className="kicker">TUẦN 26 · 2026</div>
        <h1 className="page__title">Chào buổi sáng, An 👋</h1>
        <p className="page__sub">Bạn còn <b style={{color: "var(--fg)"}}>5 ngày</b> để hoàn thành bài toán tuần này. Hãy tập trung vào phần NFRs &amp; HLD.</p>
      </div>
      <div className="row">
        <button className="btn"><Icon name="download" size={14} /> Xuất tiến độ</button>
        <button className="btn btn--primary" onClick={() => setRoute("editor")}><Icon name="play" size={14} /> Tiếp tục bài hiện tại</button>
      </div>
    </div>

    {/* Stats */}
    <div className="stat-grid">
      {STATS.map(s => (
        <div className="stat" key={s.k}>
          <div className="stat__kicker"><Icon name={s.icon} size={13} /> {s.k}</div>
          <div className="stat__value">{s.v}</div>
          <div className="stat__delta">↑ {s.d}</div>
        </div>
      ))}
    </div>

    <div className="dash-grid">
      <div className="col" style={{gap: 20}}>
        {/* Weekly challenge */}
        <div className="weekly">
          <div className="weekly__corner">★ BÀI TUẦN NÀY</div>
          <div className="row" style={{gap: 8}}>
            <LevelChip level={WEEKLY.level} />
            <span className="badge"><Icon name="clock" size={11} /> hạn {WEEKLY.due}</span>
            <span className="badge badge--blue">{WEEKLY.reward}</span>
          </div>
          <h2>{WEEKLY.title}</h2>
          <p>{WEEKLY.blurb}</p>
          <div className="row" style={{marginTop: 18, gap: 10}}>
            <button className="btn btn--primary" onClick={() => setRoute("challenge")}><Icon name="arrow" size={14} /> Xem đề bài</button>
            <button className="btn" onClick={() => setRoute("editor")}><Icon name="edit" size={14} /> Mở giải pháp đang làm</button>
            <span className="faint" style={{fontSize: 12, marginLeft: "auto"}}>
              Bạn đã hoàn thành 3/12 mục
            </span>
          </div>
          <div className="meter" style={{marginTop: 10}}><i style={{width: "25%"}} /></div>
        </div>

        {/* Heatmap */}
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Hoạt động 6 tháng qua</h3>
            <div className="row" style={{gap: 6, fontSize: 11, color: "var(--fg-faint)"}}>
              <span>ít</span>
              <i style={{width: 10, height: 10, borderRadius: 2, background: "oklch(0.24 0.008 255)"}} />
              <i style={{width: 10, height: 10, borderRadius: 2, background: "oklch(0.32 0.06 250)"}} />
              <i style={{width: 10, height: 10, borderRadius: 2, background: "oklch(0.42 0.10 250)"}} />
              <i style={{width: 10, height: 10, borderRadius: 2, background: "oklch(0.55 0.14 250)"}} />
              <i style={{width: 10, height: 10, borderRadius: 2, background: "oklch(0.70 0.165 250)"}} />
              <span>nhiều</span>
            </div>
          </div>
          <Heatmap />
          <div className="row" style={{marginTop: 14, justifyContent: "space-between", fontSize: 12, color: "var(--fg-muted)"}}>
            <span><b style={{color: "var(--fg)"}}>148</b> lần luyện trong 6 tháng</span>
            <span>Streak dài nhất: <b style={{color: "var(--fg)"}}>23 ngày</b></span>
          </div>
        </div>

        {/* Recommended */}
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Đề xuất cho bạn</h3>
            <button className="btn btn--ghost btn--sm" onClick={() => setRoute("challenges")}>Xem tất cả <Icon name="chevron" size={12} /></button>
          </div>
          <div className="col" style={{gap: 8}}>
            {CHALLENGES.slice(0, 3).map(c => (
              <div className="feed__item" key={c.id} style={{cursor: "pointer"}} onClick={() => setRoute("challenge")}>
                <div className="feed__dot" style={{background: "var(--accent-soft)", color: "var(--accent-strong)"}}>{c.glyph}</div>
                <div className="feed__body">
                  <div className="row" style={{gap: 8}}>
                    <b>{c.title}</b>
                    <LevelChip level={c.level} />
                  </div>
                  <div className="faint" style={{fontSize: 12, marginTop: 2}}>{c.desc}</div>
                </div>
                <div className="feed__time">{c.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right rail */}
      <div className="col" style={{gap: 20}}>
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Tiến độ kỹ năng</h3>
            <span className="kicker">Junior</span>
          </div>
          <div className="skills">
            {[
              { k: "Capacity Estimation", v: 78, c: "" },
              { k: "API Design",          v: 92, c: "" },
              { k: "Database Schema",     v: 65, c: "" },
              { k: "Caching",             v: 70, c: "" },
              { k: "Sharding & Replicas", v: 41, c: " meter--amber" },
              { k: "Distributed Consensus", v: 22, c: " meter--amber" },
            ].map(s => (
              <div className="skill-row" key={s.k}>
                <span>{s.k}</span>
                <div className={"meter" + s.c}><i style={{width: s.v + "%"}} /></div>
                <span>{s.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Hoạt động gần đây</h3>
          </div>
          <div className="feed">
            {[
              { t: "2h", b: "Nộp giải pháp", d: "Web Crawler · điểm 86", s: "✓", c: "var(--ok)" },
              { t: "5h", b: "Nhận review", d: "URL Shortener · 3 góp ý", s: "i", c: "var(--info)" },
              { t: "1d", b: "Mở bài mới",  d: "News Feed (Middle)",       s: "+", c: "var(--accent-strong)" },
              { t: "2d", b: "Streak +1",   d: "12 ngày liên tục",         s: "★", c: "var(--warn)" },
              { t: "3d", b: "Hoàn thành",  d: "Notification System",       s: "✓", c: "var(--ok)" },
            ].map((f, i) => (
              <div className="feed__item" key={i}>
                <div className="feed__dot" style={{color: f.c}}>{f.s}</div>
                <div className="feed__body"><b>{f.b}</b><div className="faint" style={{fontSize: 12, marginTop: 2}}>{f.d}</div></div>
                <span className="feed__time">{f.t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Xếp hạng tuần</h3>
            <span className="kicker">vietnam</span>
          </div>
          <div className="col" style={{gap: 8}}>
            {[
              { r: 1, n: "Linh Trần",  s: 1280, me: false },
              { r: 2, n: "Đức Phạm",   s: 1102, me: false },
              { r: 3, n: "Mai Nguyễn", s: 980,  me: false },
              { r: 138, n: "An Nguyễn (bạn)", s: 642, me: true },
            ].map(x => (
              <div key={x.r} className="row" style={{justifyContent: "space-between", padding: "6px 0", borderBottom: "1px dashed var(--line-soft)", color: x.me ? "var(--fg)" : "var(--fg-muted)"}}>
                <div className="row" style={{gap: 10}}>
                  <span className="mono" style={{color: "var(--fg-faint)", width: 28}}>#{x.r}</span>
                  <span style={{fontWeight: x.me ? 600 : 400}}>{x.n}</span>
                </div>
                <span className="mono" style={{color: x.me ? "var(--accent-strong)" : "var(--fg-muted)"}}>{x.s} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// =====================================================
// CHALLENGES LIST
// =====================================================
const Challenges = ({ setRoute }) => {
  const [level, setLevel] = useState("All");
  const [status, setStatus] = useState("All");
  const filtered = CHALLENGES.filter(c =>
    (level === "All" || c.level === level) &&
    (status === "All" || c.status === status.toLowerCase())
  );
  return (
    <div className="page" data-screen-label="03 Challenges">
      <div className="page__head">
        <div>
          <div className="kicker">CATALOG · 124 BÀI</div>
          <h1 className="page__title">Bài toán System Design</h1>
          <p className="page__sub">Luyện theo cấp độ. Mỗi bài gồm đề bài, mục tiêu rõ ràng và checklist 12 phần.</p>
        </div>
        <div className="row">
          <button className="btn"><Icon name="sparkles" size={14} /> Đề xuất theo AI</button>
          <button className="btn btn--primary"><Icon name="plus" size={14} /> Gợi ý bài mới</button>
        </div>
      </div>

      <div className="toolbar">
        <div className="chip-group">
          {["All", "Fresher", "Junior", "Middle", "Senior"].map(l => (
            <button key={l} className={level === l ? "active" : ""} onClick={() => setLevel(l)}>{l}</button>
          ))}
        </div>
        <div className="chip-group">
          {["All", "New", "Doing", "Done"].map(s => (
            <button key={s} className={status === s ? "active" : ""} onClick={() => setStatus(s)}>{s}</button>
          ))}
        </div>
        <div className="spacer" />
        <div className="search" style={{minWidth: 260}}>
          <Icon name="search" size={13} />
          <input placeholder="Tìm theo tên, tag..." />
        </div>
        <button className="btn btn--sm"><Icon name="filter" size={13} /> Tag</button>
        <button className="btn btn--sm"><Icon name="settings" size={13} /></button>
      </div>

      <div className="challenge-grid">
        {filtered.map(c => (
          <div className="ch-card" key={c.id} onClick={() => setRoute("challenge")}>
            <div className="ch-card__head">
              <div className="row" style={{gap: 12, alignItems: "flex-start"}}>
                <div className="glyph">{c.glyph}</div>
                <div>
                  <h3>{c.title}</h3>
                  <div className="row" style={{gap: 6, marginTop: 4}}>
                    <LevelChip level={c.level} />
                    {c.status === "new"   && <Status kind="new">mới</Status>}
                    {c.status === "doing" && <Status kind="doing">đang làm</Status>}
                    {c.status === "done"  && <Status kind="done">đã giải</Status>}
                  </div>
                </div>
              </div>
              <button className="btn btn--icon btn--ghost"><Icon name="pin" size={14} /></button>
            </div>
            <div className="ch-card__desc">{c.desc}</div>
            <div className="tags">
              {c.tags.map(t => <span className="badge" key={t}>{t}</span>)}
            </div>
            <div className="ch-card__foot">
              <span><Icon name="clock" size={11} /> {c.time}</span>
              <span><Icon name="user" size={11} /> {c.attempts.toLocaleString()} người làm</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// =====================================================
// CHALLENGE DETAIL
// =====================================================
const ChallengeDetail = ({ setRoute }) => (
  <div className="page" data-screen-label="04 Challenge Detail">
    <div className="page__crumbs">
      <a onClick={() => setRoute("challenges")} style={{cursor:"pointer", color: "var(--accent-strong)"}}>Challenges</a>
      <span className="sep">/</span>
      <span>Junior</span>
      <span className="sep">/</span>
      <span style={{color: "var(--fg)"}}>Rút Gọn URL</span>
    </div>

    <div className="detail-hero">
      <div className="row" style={{gap: 8}}>
        <LevelChip level="Junior" />
        <span className="badge"><Icon name="clock" size={11} /> 60 phút</span>
        <span className="badge badge--blue">+120 XP</span>
        <span className="badge badge--plum">Bài tuần 26</span>
      </div>
      <h1>Thiết kế hệ thống Rút Gọn URL</h1>
      <p className="lede">
        Xây dựng một dịch vụ tương tự bit.ly cho phép người dùng tạo các mã ngắn dẫn về URL gốc. Hệ thống cần phục vụ 10M người dùng hằng ngày, tạo
        ~100M URL mới mỗi ngày, xử lý ~10 tỷ lượt click mỗi tháng và đảm bảo độ trễ redirect dưới 50ms (p99).
      </p>
      <div className="detail-meta">
        <span className="badge"><Icon name="user" size={11} /> 1,284 người đã thử</span>
        <span className="badge"><Icon name="star" size={11} /> 4.6 (412 đánh giá)</span>
        <span className="badge"><Icon name="git" size={11} /> 78 lời giải mẫu</span>
      </div>
    </div>

    <div className="detail-layout">
      <div className="col" style={{gap: 20}}>
        {/* Functional Requirements */}
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Functional Requirements (FRs)</h3>
            <span className="kicker">5 yêu cầu</span>
          </div>
          <ul className="req-list">
            {FRS.map(r => (
              <li key={r.num}>
                <span className="num">{r.num}</span>
                <div><strong>{r.title}.</strong> <span className="muted">{r.body}</span></div>
              </li>
            ))}
          </ul>
        </div>

        {/* NFRs */}
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Non-Functional Requirements (NFRs)</h3>
            <span className="kicker">4 thuộc tính chất lượng</span>
          </div>
          <ul className="req-list">
            {NFRS.map(r => (
              <li key={r.num}>
                <span className="num">{r.num}</span>
                <div>
                  <strong>{r.title}.</strong> <span className="muted">{r.body}</span>
                  <div style={{marginTop: 4}}>
                    <span className="badge badge--blue">{r.v}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Assumptions / capacity */}
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Capacity Estimation gợi ý</h3>
            <span className="kicker">SRs</span>
          </div>
          <div className="codeblock">
{`# Giả định
DAU                 = 10,000,000
URL mới / DAU / ngày = 10
URL mới / ngày      = 100M
Tỷ lệ Read:Write    = 100:1     → 10B click / tháng
Kích thước record   = ~500B     → 50 TB sau 12 tháng (chưa nhân replicas)
Throughput peak     = 100M / 86400 ≈ 1.2K wps  ×3 burst → 4K wps`}
          </div>
        </div>

        {/* Hints */}
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Gợi ý phương pháp tiếp cận</h3>
            <button className="btn btn--ghost btn--sm">Ẩn gợi ý</button>
          </div>
          <ol className="muted" style={{paddingLeft: 18, lineHeight: 1.7, fontSize: 13.5}}>
            <li>Bắt đầu bằng việc làm rõ tỷ lệ Read:Write — nó quyết định chiến lược cache.</li>
            <li>So sánh 3 cách sinh ID: hash MD5, counter + Base62, Snowflake. Phân tích trade-off.</li>
            <li>Vẽ HLD: Client → CDN → API GW → Redirect Service → Cache → DB.</li>
            <li>Tính dung lượng cache cho 20% URL active để đạt 95% hit rate.</li>
            <li>Khi nào cần sharding? Theo prefix mã ngắn hay theo userId?</li>
          </ol>
        </div>
      </div>

      {/* Right side */}
      <div className="col" style={{gap: 16, position: "sticky", top: 80, alignSelf: "start"}}>
        <div className="sidecard" style={{padding: 0}}>
          <div style={{padding: 18}}>
            <div className="kicker" style={{marginBottom: 8}}>SẴN SÀNG?</div>
            <h3 style={{margin: "0 0 4px", fontSize: 16}}>Bắt đầu giải</h3>
            <p className="faint" style={{fontSize: 12.5, margin: "0 0 14px"}}>Giải pháp tự lưu mỗi 30 giây. Có thể dừng và tiếp tục sau.</p>
            <button className="btn btn--primary btn--lg" style={{width: "100%", justifyContent: "center"}} onClick={() => setRoute("editor")}>
              <Icon name="play" size={14} /> Mở Solution Editor
            </button>
            <div className="row" style={{marginTop: 10, gap: 8}}>
              <button className="btn btn--sm" style={{flex: 1, justifyContent: "center"}}><Icon name="pin" size={12} /> Đánh dấu</button>
              <button className="btn btn--sm" style={{flex: 1, justifyContent: "center"}}><Icon name="share" size={12} /> Chia sẻ</button>
            </div>
          </div>
        </div>

        <div className="sidecard">
          <h3 className="card__title" style={{marginBottom: 12}}>Tham số hệ thống (SRs)</h3>
          {SRS.map(x => (
            <div className="kv" key={x.k}>
              <span>{x.k}</span><span>{x.v}</span>
            </div>
          ))}
        </div>

        <div className="sidecard">
          <h3 className="card__title" style={{marginBottom: 12}}>Khái niệm bạn cần</h3>
          <div className="col" style={{gap: 8}}>
            {[
              { t: "Base62 Encoding", icon: "code" },
              { t: "Consistent Hashing", icon: "layers" },
              { t: "Read-through Cache", icon: "boltZap" },
              { t: "CAP Theorem", icon: "shield" },
            ].map(x => (
              <div key={x.t} className="row" style={{gap: 10, padding: "6px 0", color: "var(--fg-muted)", fontSize: 13}}>
                <Icon name={x.icon} size={14} /><span>{x.t}</span>
                <span className="spacer" />
                <Icon name="arrow" size={12} className="faint" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// =====================================================
// SOLUTION EDITOR (with tabs)
// =====================================================
const EDITOR_SECTIONS = [
  { id: "fr",   label: "Functional Reqs",    icon: "check",   group: "Requirements", status: "done" },
  { id: "nfr",  label: "Non-Functional Reqs", icon: "shield",  group: "Requirements", status: "done" },
  { id: "sr",   label: "Capacity / SRs",     icon: "target",  group: "Requirements", status: "done" },
  { id: "hld",  label: "High-Level Design",  icon: "diagram", group: "Architecture", status: "doing" },
  { id: "api",  label: "API Design",         icon: "api",     group: "Architecture", status: "todo" },
  { id: "db",   label: "Database Schema",    icon: "db",      group: "Architecture", status: "todo" },
  { id: "flow", label: "Data Flow",          icon: "layers",  group: "Architecture", status: "todo" },
  { id: "lld",  label: "Low-Level Design",   icon: "server",  group: "Detail",       status: "todo" },
  { id: "scale", label: "Scalability",       icon: "boltZap", group: "Quality",      status: "todo" },
  { id: "perf", label: "Performance",        icon: "boltZap", group: "Quality",      status: "todo" },
  { id: "sec",  label: "Security",           icon: "shield",  group: "Quality",      status: "todo" },
  { id: "err",  label: "Error & Monitoring", icon: "alert",   group: "Quality",      status: "todo" },
  { id: "tradeoffs", label: "Trade-offs",    icon: "git",     group: "Closing",      status: "todo" },
];

const EditorScreen = ({ setRoute }) => {
  const [section, setSection] = useState("hld");
  const grouped = {};
  EDITOR_SECTIONS.forEach(s => { (grouped[s.group] = grouped[s.group] || []).push(s); });
  const current = EDITOR_SECTIONS.find(s => s.id === section);
  const idx = EDITOR_SECTIONS.findIndex(s => s.id === section);

  return (
    <div data-screen-label="05 Solution Editor">
      <div className="topnav" style={{position: "static", borderTop: "1px solid var(--line-soft)", padding: "8px 24px"}}>
        <button className="btn btn--ghost btn--sm" onClick={() => setRoute("challenge")}>
          <Icon name="chevron" size={12} className="" style={{transform: "rotate(180deg)"}} /> Đề bài
        </button>
        <div style={{borderLeft: "1px solid var(--line)", height: 22}} />
        <div>
          <div className="row" style={{gap: 8}}>
            <strong style={{fontSize: 14}}>Rút Gọn URL</strong>
            <LevelChip level="Junior" />
            <span className="badge badge--green badge--dot">Đã lưu 2s trước</span>
          </div>
          <div className="faint" style={{fontSize: 11.5, marginTop: 1, fontFamily: "var(--font-mono)"}}>solutions/url-shortener · v3 (draft)</div>
        </div>
        <div className="spacer" />
        <div className="row" style={{gap: 6}}>
          <button className="btn btn--sm"><Icon name="eye" size={12} /> Xem trước</button>
          <button className="btn btn--sm"><Icon name="download" size={12} /> Xuất</button>
          <button className="btn btn--sm"><Icon name="share" size={12} /> Chia sẻ</button>
          <button className="btn btn--primary btn--sm"><Icon name="check" size={12} /> Nộp giải pháp</button>
        </div>
      </div>

      <div className="editor">
        {/* Left nav: section checklist */}
        <aside className="editor__nav">
          {Object.entries(grouped).map(([g, items]) => (
            <React.Fragment key={g}>
              <div className="editor__navhead">{g}</div>
              <div className="editor__navgrp">
                {items.map((s, i) => {
                  const n = EDITOR_SECTIONS.findIndex(x => x.id === s.id) + 1;
                  return (
                    <button key={s.id} className={"editor__navitem " + (section === s.id ? "active " : "") + (s.status === "done" ? "done" : "")} onClick={() => setSection(s.id)}>
                      <span className="step">{s.status === "done" ? "✓" : n}</span>
                      <span>{s.label}</span>
                      <span className="nav-status">{s.status === "done" ? "" : s.status === "doing" ? "···" : ""}</span>
                    </button>
                  );
                })}
              </div>
            </React.Fragment>
          ))}

          <div style={{padding: "16px 10px 0", borderTop: "1px solid var(--line-soft)", marginTop: 16}}>
            <div className="row" style={{justifyContent: "space-between", fontSize: 12, color: "var(--fg-muted)"}}>
              <span>Hoàn thành</span><span className="mono">3 / 13</span>
            </div>
            <div className="meter" style={{marginTop: 6}}><i style={{width: "23%"}} /></div>
          </div>
        </aside>

        {/* Main canvas */}
        <main className="editor__main">
          <div className="editor__head">
            <div>
              <div className="kicker">SECTION {idx + 1} / {EDITOR_SECTIONS.length}</div>
              <h2 className="editor__title">{current.label}</h2>
              <p className="editor__sub">{sectionSub(current.id)}</p>
            </div>
            <div className="row" style={{gap: 6}}>
              <button className="btn btn--sm"><Icon name="chevron" size={12} style={{transform: "rotate(180deg)"}} /> Trước</button>
              <button className="btn btn--sm btn--primary">Tiếp <Icon name="chevron" size={12} /></button>
            </div>
          </div>

          <EditorSection id={section} />
        </main>

        {/* Right rail: tips & AI */}
        <aside className="editor__rail">
          <div className="kicker" style={{marginBottom: 10}}>TRỢ LÝ AI</div>
          <div className="tip">
            <b>Gợi ý cho mục HLD:</b><br/>
            Hãy vẽ ít nhất 4 thành phần: <b>API Gateway, Service tầng app, Cache, DB</b>. Sau đó chú thích cụ thể <b>protocol</b> và <b>chiều mũi tên</b> (đồng bộ / bất đồng bộ).
          </div>

          <div style={{marginTop: 16}}>
            <h4 className="kicker" style={{margin: "0 0 8px"}}>CHECKLIST</h4>
            <div className="col" style={{gap: 6}}>
              {[
                ["Có Load Balancer phía trước", true],
                ["Tách Read replica & Write primary", true],
                ["Cache lớp redirect", false],
                ["Chiến lược ID generation", false],
                ["Plan cho hot keys",      false],
              ].map(([t, ok]) => (
                <label key={t} className="row" style={{gap: 8, fontSize: 12.5, color: ok ? "var(--fg)" : "var(--fg-muted)"}}>
                  <input type="checkbox" defaultChecked={ok} style={{accentColor: "var(--accent)"}} />
                  <span style={{textDecoration: ok ? "line-through" : "none"}}>{t}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{marginTop: 18}}>
            <h4 className="kicker" style={{margin: "0 0 8px"}}>TIÊU CHÍ CHẤM</h4>
            <div className="col" style={{gap: 8, fontSize: 12.5}}>
              <div className="row" style={{justifyContent: "space-between"}}><span className="muted">Đầy đủ thành phần</span><b>4/5</b></div>
              <div className="meter meter--thin"><i style={{width: "80%"}} /></div>
              <div className="row" style={{justifyContent: "space-between"}}><span className="muted">Trade-offs rõ ràng</span><b>2/4</b></div>
              <div className="meter meter--thin meter--amber"><i style={{width: "50%"}} /></div>
              <div className="row" style={{justifyContent: "space-between"}}><span className="muted">Số liệu cụ thể</span><b>3/3</b></div>
              <div className="meter meter--thin meter--green"><i style={{width: "100%"}} /></div>
            </div>
          </div>

          <button className="btn btn--primary btn--sm" style={{width: "100%", justifyContent: "center", marginTop: 18}}>
            <Icon name="sparkles" size={12} /> Hỏi AI về phần này
          </button>
        </aside>
      </div>
    </div>
  );
};

const sectionSub = (id) => ({
  fr:   "Hệ thống PHẢI làm được gì? Liệt kê tính năng người dùng có thể thực hiện.",
  nfr:  "Hệ thống PHẢI tốt đến mức nào? Latency, availability, durability, security.",
  sr:   "Ước tính dung lượng: DAU, throughput, storage, bandwidth.",
  hld:  "Vẽ kiến trúc tổng thể. Mỗi component, mỗi mũi tên đều phải có lý do.",
  api:  "Endpoint nào? HTTP method, request/response shape, mã trạng thái.",
  db:   "Bảng, quan hệ, index. Chọn SQL hay NoSQL — vì sao?",
  flow: "Dòng dữ liệu: từ click người dùng đến khi nhận response.",
  lld:  "Đi sâu vào logic từng service: cấu trúc dữ liệu, thuật toán.",
  scale: "Khi tải tăng 10×, 100× — thay đổi ở đâu?",
  perf: "CDN, MQ, async — kỹ thuật tối ưu.",
  sec:  "AuthN, AuthZ, mã hoá, rate limit, abuse.",
  err:  "Retry, circuit breaker, logging, metrics, alerts.",
  tradeoffs: "Bạn đã đánh đổi gì? Tại sao không chọn phương án khác?",
}[id] || "");

// section bodies
const EditorSection = ({ id }) => {
  if (id === "fr")  return <SectionList items={FRS} title="Yêu cầu chức năng" />;
  if (id === "nfr") return <SectionList items={NFRS} title="Yêu cầu phi chức năng" showBadge />;
  if (id === "sr")  return <SectionCapacity />;
  if (id === "hld") return <SectionHLD />;
  if (id === "api") return <SectionAPI />;
  if (id === "db")  return <SectionDB />;
  if (id === "flow") return <SectionFlow />;
  return <SectionPlaceholder id={id} />;
};

const SectionList = ({ items, title, showBadge }) => (
  <>
    <div className="row" style={{justifyContent: "space-between", marginBottom: 10}}>
      <h4 className="card__title">{title}</h4>
      <button className="btn btn--sm"><Icon name="sparkles" size={12} /> Đề xuất từ AI</button>
    </div>
    <div className="item-list">
      {items.map(r => (
        <div className="item-row" key={r.num}>
          <span className="handle">⋮⋮</span>
          <div className="body">
            <strong>{r.num} — {r.title}</strong>
            <small>{r.body}</small>
          </div>
          <div className="actions">
            {showBadge && r.v && <span className="badge badge--blue">{r.v}</span>}
            <button className="btn btn--icon btn--ghost btn--sm"><Icon name="edit" size={12} /></button>
            <button className="btn btn--icon btn--ghost btn--sm"><Icon name="x" size={12} /></button>
          </div>
        </div>
      ))}
    </div>
    <div className="add-row">
      <input className="input" placeholder={"Thêm " + title.toLowerCase() + "..."} />
      <button className="btn btn--primary"><Icon name="plus" size={13} /> Thêm</button>
    </div>
  </>
);

const SectionCapacity = () => (
  <>
    <div className="row" style={{gap: 12, marginBottom: 14, flexWrap: "wrap"}}>
      {SRS.map(x => (
        <div className="stat" key={x.k} style={{flex: "1 1 180px"}}>
          <div className="stat__kicker">{x.k}</div>
          <div className="stat__value" style={{fontSize: 22, fontFamily: "var(--font-mono)"}}>{x.v}</div>
        </div>
      ))}
    </div>
    <h4 className="card__title" style={{margin: "20px 0 10px"}}>Tính toán dung lượng</h4>
    <CodeBlock html={`<span class="c"># Storage</span>
<span class="p">records_per_year</span> = 100_000_000 × 365 = <span class="n">36_500_000_000</span>
<span class="p">bytes_per_record</span> = <span class="n">500</span>            <span class="c"># url + meta + ttl</span>
<span class="p">storage</span> ≈ 36.5B × 500B = <span class="n">18.25 TB</span>     <span class="c"># × 3 replicas → ~55 TB</span>

<span class="c"># Cache</span>
<span class="p">hot_set</span> ≈ <span class="n">20%</span> active in 24h × avg 500B = <span class="n">~2 GB</span> per shard

<span class="c"># QPS</span>
<span class="p">read_qps</span>  = (100M × 100) / 86400 ≈ <span class="n">115K</span>
<span class="p">write_qps</span> = 100M / 86400          ≈ <span class="n">1.2K</span>`} />
  </>
);

const SectionHLD = () => {
  const [tool, setTool] = useState("select");
  const tools = [
    { id: "select", icon: "user", label: "Chọn" },
    { id: "rect",   icon: "server", label: "Khối" },
    { id: "arrow",  icon: "arrow", label: "Mũi tên" },
    { id: "text",   icon: "code", label: "Text" },
  ];
  return (
    <>
      <div className="row" style={{justifyContent: "space-between", marginBottom: 10}}>
        <h4 className="card__title">High-Level Architecture</h4>
        <div className="row" style={{gap: 6}}>
          <button className="btn btn--sm"><Icon name="download" size={12} /> PNG</button>
          <button className="btn btn--sm"><Icon name="code" size={12} /> Mermaid</button>
        </div>
      </div>

      <div className="canvas-wrap">
        <div className="canvas-grid" />

        <div className="canvas-toolbar">
          {tools.map(t => (
            <button key={t.id} className={tool === t.id ? "active" : ""} onClick={() => setTool(t.id)} title={t.label}>
              <Icon name={t.icon} size={14} />
            </button>
          ))}
          <div style={{borderLeft: "1px solid var(--line)", margin: "0 4px"}} />
          <button title="Undo"><Icon name="git" size={14} /></button>
          <button title="Zoom"><Icon name="search" size={14} /></button>
        </div>

        <div className="canvas-side">
          <h4>Stencil</h4>
          <div className="shape-grid">
            <div className="shape-tile">▭</div>
            <div className="shape-tile">◇</div>
            <div className="shape-tile">⬭</div>
            <div className="shape-tile">⌬</div>
            <div className="shape-tile">⎔</div>
            <div className="shape-tile">⌭</div>
          </div>
          <h4 style={{marginTop: 12}}>Templates</h4>
          <div className="col" style={{gap: 4, fontSize: 11.5, color: "var(--fg-muted)"}}>
            <span>· Microservices base</span>
            <span>· Event-driven</span>
            <span>· CQRS + Read replicas</span>
            <span>· CDN + Origin</span>
          </div>
        </div>

        {/* Arrows under nodes */}
        <svg style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}>
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="oklch(0.70 0.165 250)" />
            </marker>
            <marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="oklch(0.45 0.012 255)" />
            </marker>
          </defs>
          <path d="M150,180 L260,180" className="svg-arrow svg-arrow-active" markerEnd="url(#arr)" />
          <path d="M380,180 L490,180" className="svg-arrow svg-arrow-active" markerEnd="url(#arr)" />
          <path d="M610,180 L720,180" className="svg-arrow svg-arrow-active" markerEnd="url(#arr)" />
          <path d="M555,210 Q555,260 405,260 L405,300" className="svg-arrow" markerEnd="url(#arr2)" />
          <path d="M780,210 L780,300" className="svg-arrow" markerEnd="url(#arr2)" />
          <path d="M820,330 Q900,330 900,200" className="svg-arrow" markerEnd="url(#arr2)" strokeDasharray="3,3" />

          <text x="200" y="170" className="svg-label">HTTPS</text>
          <text x="430" y="170" className="svg-label">REST</text>
          <text x="650" y="170" className="svg-label">gRPC</text>
          <text x="560" y="240" className="svg-label">cache miss</text>
          <text x="790" y="260" className="svg-label">writes</text>
        </svg>

        <div className="node node--client" style={{top: 165, left: 70}}>
          <span className="glyph">U</span>
          <div><b>Client</b><small>Browser / SDK</small></div>
        </div>
        <div className="node selected" style={{top: 165, left: 270}}>
          <span className="glyph">GW</span>
          <div><b>API Gateway</b><small>TLS · auth · rate-limit</small></div>
        </div>
        <div className="node" style={{top: 165, left: 500}}>
          <span className="glyph">SVC</span>
          <div><b>Shorten Service</b><small>stateless · 8 pods</small></div>
        </div>
        <div className="node node--cache" style={{top: 165, left: 730}}>
          <span className="glyph">$</span>
          <div><b>Redis Cluster</b><small>3 shards · LRU</small></div>
        </div>
        <div className="node node--db" style={{top: 310, left: 340}}>
          <span className="glyph">DB</span>
          <div><b>Postgres Primary</b><small>writes · sharded by id</small></div>
        </div>
        <div className="node node--db" style={{top: 310, left: 720}}>
          <span className="glyph">DB</span>
          <div><b>Postgres Replicas</b><small>×3 · read</small></div>
        </div>
        <div className="node node--queue" style={{top: 410, left: 500}}>
          <span className="glyph">Q</span>
          <div><b>Kafka — analytics</b><small>click events</small></div>
        </div>
      </div>

      <div className="row" style={{marginTop: 14, gap: 10, justifyContent: "space-between"}}>
        <div className="row" style={{gap: 8, fontSize: 12, color: "var(--fg-muted)"}}>
          <span><i style={{display:"inline-block", width: 10, height: 10, borderRadius: 2, background: "var(--accent)", marginRight: 6}} />synchronous</span>
          <span><i style={{display:"inline-block", width: 10, height: 10, borderRadius: 2, background: "var(--line-strong)", marginRight: 6}} />async / write-through</span>
        </div>
        <div className="faint" style={{fontSize: 12}}>7 thành phần · 6 cạnh · 2 ranh giới tin cậy</div>
      </div>

      <h4 className="card__title" style={{margin: "24px 0 8px"}}>Ghi chú thiết kế</h4>
      <textarea className="textarea" defaultValue={"- Đặt API Gateway tách biệt để cô lập rate-limit và auth khỏi business logic.\n- Redis làm read-through cache; TTL 24h cho key nóng để giữ hit rate ≥ 95%.\n- Postgres sharded theo prefix base62 — phân bố đều, dễ rehash khi mở rộng.\n- Mọi click sẽ enqueue vào Kafka để pipeline phân tích bất đồng bộ."} rows={6} />
    </>
  );
};

const SectionAPI = () => (
  <>
    <div className="row" style={{justifyContent: "space-between", marginBottom: 14}}>
      <h4 className="card__title">REST endpoints</h4>
      <div className="row" style={{gap: 6}}>
        <button className="btn btn--sm"><Icon name="code" size={12} /> Xuất OpenAPI</button>
        <button className="btn btn--primary btn--sm"><Icon name="plus" size={12} /> Thêm endpoint</button>
      </div>
    </div>
    <div className="col" style={{gap: 8}}>
      {[
        { m: "POST", c: "post",   p: "/api/v1/urls",                  d: "Tạo mã ngắn từ URL dài", res: "201 Created" },
        { m: "GET",  c: "get",    p: "/r/{code}",                     d: "Redirect 301 về URL gốc", res: "301 Moved" },
        { m: "GET",  c: "get",    p: "/api/v1/urls/{code}",           d: "Lấy thông tin URL & thống kê", res: "200 OK" },
        { m: "PUT",  c: "put",    p: "/api/v1/urls/{code}",           d: "Cập nhật alias hoặc TTL", res: "200 OK" },
        { m: "DELETE", c: "delete", p: "/api/v1/urls/{code}",         d: "Vô hiệu hoá mã ngắn",   res: "204 No Content" },
        { m: "GET",  c: "get",    p: "/api/v1/urls/{code}/clicks",   d: "Thống kê click theo thời gian", res: "200 OK" },
      ].map((r, i) => (
        <div className="api-row" key={i}>
          <span className={"api-method m-" + r.c}>{r.m}</span>
          <div>
            <span className="api-path">
              {r.p.split("/").map((seg, j) => seg.startsWith("{") ? <span key={j} className="var">/{seg}</span> : (j === 0 ? "" : "/" + seg))}
            </span>
            <small>{r.d}</small>
          </div>
          <span className="badge mono">{r.res}</span>
        </div>
      ))}
    </div>

    <h4 className="card__title" style={{margin: "26px 0 10px"}}>Schema request — POST /urls</h4>
    <CodeBlock html={`<span class="k">POST</span> /api/v1/urls
<span class="k">Content-Type</span>: <span class="s">application/json</span>
<span class="k">Authorization</span>: <span class="s">Bearer &lt;jwt&gt;</span>

{
  <span class="p">"url"</span>: <span class="s">"https://example.com/very/long/path?utm=x"</span>,
  <span class="p">"alias"</span>: <span class="s">"my-link"</span>,       <span class="c">// optional, 4-20 chars</span>
  <span class="p">"ttl_days"</span>: <span class="n">90</span>             <span class="c">// optional, default 365</span>
}

<span class="c">// 201 Created</span>
{
  <span class="p">"code"</span>: <span class="s">"aZ8kQp1"</span>,
  <span class="p">"short_url"</span>: <span class="s">"https://sd.link/aZ8kQp1"</span>,
  <span class="p">"expires_at"</span>: <span class="s">"2026-08-13T00:00:00Z"</span>
}`} />
  </>
);

const SectionDB = () => (
  <>
    <div className="row" style={{justifyContent: "space-between", marginBottom: 14}}>
      <h4 className="card__title">Database Schema</h4>
      <div className="row" style={{gap: 6}}>
        <span className="badge badge--blue">PostgreSQL · sharded</span>
        <button className="btn btn--sm"><Icon name="code" size={12} /> Xuất SQL</button>
      </div>
    </div>

    <div className="schema-grid">
      <div className="schema-table">
        <h5>urls</h5>
        <ul>
          <li className="pk"><span className="name">code</span><span className="type">varchar(7) PK</span></li>
          <li><span className="name">long_url</span><span className="type">text</span></li>
          <li className="fk"><span className="name">user_id</span><span className="type">uuid</span></li>
          <li><span className="name">expires_at</span><span className="type">timestamptz</span></li>
          <li><span className="name">created_at</span><span className="type">timestamptz</span></li>
          <li><span className="name">is_active</span><span className="type">boolean</span></li>
        </ul>
      </div>
      <div className="schema-table">
        <h5>users</h5>
        <ul>
          <li className="pk"><span className="name">id</span><span className="type">uuid PK</span></li>
          <li><span className="name">email</span><span className="type">citext UNQ</span></li>
          <li><span className="name">plan</span><span className="type">enum</span></li>
          <li><span className="name">quota_per_day</span><span className="type">int</span></li>
          <li><span className="name">created_at</span><span className="type">timestamptz</span></li>
        </ul>
      </div>
      <div className="schema-table">
        <h5>click_events</h5>
        <ul>
          <li className="pk"><span className="name">id</span><span className="type">bigserial PK</span></li>
          <li className="fk"><span className="name">code</span><span className="type">varchar(7)</span></li>
          <li><span className="name">ts</span><span className="type">timestamptz</span></li>
          <li><span className="name">country</span><span className="type">char(2)</span></li>
          <li><span className="name">ua_hash</span><span className="type">bigint</span></li>
          <li><span className="name">referrer</span><span className="type">text</span></li>
        </ul>
      </div>
      <div className="schema-table">
        <h5>rate_limit (Redis)</h5>
        <ul>
          <li><span className="name">key</span><span className="type">user:{"{id}"}:wd</span></li>
          <li><span className="name">value</span><span className="type">int (counter)</span></li>
          <li><span className="name">ttl</span><span className="type">86400s</span></li>
        </ul>
      </div>
    </div>

    <h4 className="card__title" style={{margin: "24px 0 8px"}}>Index strategy</h4>
    <CodeBlock html={`<span class="k">CREATE INDEX</span> idx_urls_user_active <span class="k">ON</span> urls(user_id) <span class="k">WHERE</span> is_active;
<span class="k">CREATE INDEX</span> idx_urls_expires    <span class="k">ON</span> urls(expires_at) <span class="k">WHERE</span> is_active;
<span class="k">CREATE INDEX</span> idx_clicks_code_ts  <span class="k">ON</span> click_events(code, ts <span class="k">DESC</span>); <span class="c">-- composite</span>

<span class="c">-- partitioning: click_events by ts (monthly), urls by hash(code)</span>`} />
  </>
);

const SectionFlow = () => (
  <>
    <div className="row" style={{justifyContent: "space-between", marginBottom: 14}}>
      <h4 className="card__title">Data Flow — đường đi của một click</h4>
      <button className="btn btn--sm"><Icon name="play" size={12} /> Animate</button>
    </div>
    <div className="card" style={{padding: 0, overflow: "hidden"}}>
      <svg viewBox="0 0 900 420" style={{width: "100%", display: "block"}}>
        <defs>
          <marker id="arrf" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="oklch(0.70 0.165 250)" />
          </marker>
        </defs>
        {/* vertical lifelines */}
        {[
          ["Client",   80],
          ["CDN",     220],
          ["Gateway", 360],
          ["Service", 500],
          ["Cache",   640],
          ["DB",      780],
        ].map(([n, x], i) => (
          <g key={i}>
            <rect x={x - 50} y="20" width="100" height="32" rx="6" fill="oklch(0.22 0.008 255)" stroke="oklch(0.30 0.010 255)" />
            <text x={x} y="40" textAnchor="middle" fill="oklch(0.96 0.004 255)" fontFamily="var(--font-sans)" fontSize="12">{n}</text>
            <line x1={x} y1="52" x2={x} y2="390" stroke="oklch(0.27 0.010 255)" strokeDasharray="4,4" />
          </g>
        ))}

        {/* messages */}
        {[
          ["GET /r/abc1234",         80, 220,  90],
          ["forward (miss CDN)",    220, 360, 130],
          ["validate + rate-limit", 360, 500, 170],
          ["GET code:abc1234",      500, 640, 210],
          ["[MISS]",                640, 500, 240, true],
          ["SELECT long_url",       500, 780, 280],
          ["row",                   780, 500, 320, true],
          ["301 + Location",        500,  80, 360],
        ].map(([t, x1, x2, y, dashed], i) => {
          const left = Math.min(x1, x2), right = Math.max(x1, x2);
          const dir = x2 > x1 ? 1 : -1;
          return (
            <g key={i}>
              <line x1={x1} y1={y} x2={x2 - dir * 6} y2={y}
                stroke="oklch(0.70 0.165 250)" strokeWidth="1.5"
                strokeDasharray={dashed ? "4,4" : "0"}
                markerEnd="url(#arrf)" />
              <text x={(left + right) / 2} y={y - 6} textAnchor="middle"
                    fontFamily="var(--font-mono)" fontSize="11"
                    fill="oklch(0.72 0.010 255)">{t}</text>
            </g>
          );
        })}
      </svg>
    </div>
    <p className="muted" style={{fontSize: 13, marginTop: 12, lineHeight: 1.6}}>
      Đường đi tiêu chuẩn cho redirect: <b style={{color: "var(--fg)"}}>1 RTT TLS</b>, <b style={{color: "var(--fg)"}}>cache lookup</b>, fallback DB chỉ khi miss. Khi miss xảy ra, ghi lại
      vào cache với TTL 1 giờ để tránh thundering herd.
    </p>
  </>
);

const SectionPlaceholder = ({ id }) => (
  <div className="card" style={{padding: 40, textAlign: "center"}}>
    <Icon name="edit" size={20} className="muted" />
    <h3 style={{margin: "12px 0 4px", fontSize: 15}}>Mục này chưa được hoàn thành</h3>
    <p className="muted" style={{fontSize: 13, marginBottom: 18}}>Bắt đầu viết nội dung cho <code className="mono">{id.toUpperCase()}</code> — bạn có thể yêu cầu AI gợi ý khung sườn.</p>
    <button className="btn btn--primary"><Icon name="sparkles" size={13} /> Tạo dàn ý bằng AI</button>
  </div>
);

// =====================================================
// LIBRARY
// =====================================================
const SAMPLES = [
  { id: 1, t: "Designing Twitter",       l: "Senior",  by: "Linh Trần",  r: 4.9, v: "12.4k", tags: ["Feed", "Fanout"] },
  { id: 2, t: "URL Shortener — bit.ly",  l: "Junior",  by: "Đức Phạm",   r: 4.8, v: "8.2k",  tags: ["Cache", "ID Gen"] },
  { id: 3, t: "WhatsApp Chat",           l: "Senior",  by: "Mai Nguyễn", r: 4.7, v: "10.1k", tags: ["WebSocket"] },
  { id: 4, t: "Distributed Rate Limiter", l: "Middle", by: "Long Vũ",   r: 4.6, v: "5.5k",  tags: ["Redis"] },
  { id: 5, t: "Top-K Trending Hashtags", l: "Middle",  by: "Khoa Lê",    r: 4.5, v: "3.9k",  tags: ["Count-Min"] },
  { id: 6, t: "Hệ thống Đăng ký Auth",   l: "Fresher", by: "Hà My",     r: 4.4, v: "9.0k",  tags: ["OAuth"] },
  { id: 7, t: "TinyURL Lite (FR-only)",  l: "Fresher", by: "An Nguyễn",  r: 4.3, v: "1.2k",  tags: ["Beginner"] },
  { id: 8, t: "Netflix Video Encoding",  l: "Senior",  by: "Tuấn Cao",   r: 4.8, v: "6.7k",  tags: ["Pipeline"] },
];

const ArchMini = ({ kind }) => (
  <svg viewBox="0 0 280 130">
    <defs>
      <marker id={"a"+kind} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 z" fill="oklch(0.70 0.165 250)" />
      </marker>
    </defs>
    {[ [30,60], [105,40], [105,80], [200,40], [200,80], [260,60] ].map((p, i) => (
      <rect key={i} x={p[0]-22} y={p[1]-12} width="44" height="24" rx="5"
        fill="oklch(0.245 0.009 255)" stroke="oklch(0.36 0.011 255)" />
    ))}
    <line x1="52" y1="55" x2="83" y2="42" stroke="oklch(0.70 0.165 250)" markerEnd={"url(#a"+kind+")"} />
    <line x1="52" y1="65" x2="83" y2="78" stroke="oklch(0.70 0.165 250)" markerEnd={"url(#a"+kind+")"} />
    <line x1="127" y1="40" x2="178" y2="40" stroke="oklch(0.70 0.165 250)" markerEnd={"url(#a"+kind+")"} />
    <line x1="127" y1="80" x2="178" y2="80" stroke="oklch(0.70 0.165 250)" markerEnd={"url(#a"+kind+")"} />
    <line x1="222" y1="42" x2="238" y2="55" stroke="oklch(0.70 0.165 250)" markerEnd={"url(#a"+kind+")"} />
    <line x1="222" y1="78" x2="238" y2="65" stroke="oklch(0.70 0.165 250)" markerEnd={"url(#a"+kind+")"} />
  </svg>
);

const Library = ({ setRoute }) => (
  <div className="page" data-screen-label="06 Solutions Library">
    <div className="page__head">
      <div>
        <div className="kicker">SAMPLE SOLUTIONS · 247 BÀI</div>
        <h1 className="page__title">Thư viện giải pháp mẫu</h1>
        <p className="page__sub">Tham khảo những bài giải được đánh giá cao từ kỹ sư senior &amp; cộng đồng. Lọc theo độ khó, công nghệ hoặc loại bài.</p>
      </div>
      <div className="row">
        <button className="btn"><Icon name="filter" size={14} /> Bộ lọc nâng cao</button>
        <button className="btn btn--primary"><Icon name="plus" size={14} /> Gửi giải pháp của bạn</button>
      </div>
    </div>

    <div className="lib-layout">
      <aside>
        <div className="facet">
          <div className="search">
            <Icon name="search" size={13} /><input placeholder="Tìm theo tên..." />
          </div>
          <h5>Cấp độ</h5>
          {["Fresher", "Junior", "Middle", "Senior"].map(l => (
            <label key={l}><input type="checkbox" defaultChecked={l === "Junior" || l === "Middle"} /> {l}</label>
          ))}
          <h5>Loại bài</h5>
          {["Social / Feed", "Messaging", "Storage", "Search", "Payment", "Streaming", "Auth & Identity"].map(l => (
            <label key={l}><input type="checkbox" /> {l}</label>
          ))}
          <h5>Công nghệ</h5>
          {["Redis", "Kafka", "Postgres", "Cassandra", "WebSocket", "S3"].map(l => (
            <label key={l}><input type="checkbox" /> {l}</label>
          ))}
          <h5>Sắp xếp theo</h5>
          <select className="select" defaultValue="rating">
            <option value="rating">Đánh giá cao nhất</option>
            <option value="views">Nhiều lượt xem</option>
            <option value="new">Mới nhất</option>
          </select>
        </div>
      </aside>

      <div className="lib-grid">
        {SAMPLES.map(s => (
          <div className="lib-card" key={s.id} onClick={() => setRoute("solution")}>
            <div className="lib-card__cover">
              <div className="mini-arch"><ArchMini kind={s.id} /></div>
            </div>
            <div className="lib-card__body">
              <div className="row" style={{gap: 6, marginBottom: 6}}>
                <LevelChip level={s.l} />
                {s.tags.map(t => <span className="badge" key={t}>{t}</span>)}
              </div>
              <h4>{s.t}</h4>
              <p>Bài giải mẫu chi tiết với 12 phần, kèm capacity estimation và phân tích trade-offs.</p>
            </div>
            <div className="lib-card__foot">
              <span>by <b style={{color: "var(--fg)"}}>{s.by}</b></span>
              <span><span className="rating">★ {s.r}</span> · {s.v} views</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// =====================================================
// PROFILE
// =====================================================
const Profile = () => (
  <div className="page" data-screen-label="07 Profile">
    <div className="page__head" style={{marginBottom: 18}}>
      <div>
        <div className="kicker">HỒ SƠ CÁ NHÂN</div>
        <h1 className="page__title">Hồ sơ &amp; thành tích</h1>
      </div>
      <div className="row">
        <button className="btn"><Icon name="settings" size={14} /> Cài đặt</button>
        <button className="btn"><Icon name="share" size={14} /> Chia sẻ hồ sơ</button>
      </div>
    </div>

    <div className="profile-hero">
      <div className="av">AN</div>
      <div>
        <h1>An Nguyễn</h1>
        <div className="handle">@an.nguyen · Hà Nội · Junior Backend Engineer</div>
        <div className="row" style={{marginTop: 8}}>
          <LevelChip level="Junior" />
          <span className="badge"><Icon name="flame" size={11} /> 12 ngày streak</span>
          <span className="badge"><Icon name="star" size={11} /> 4 huy hiệu</span>
          <span className="badge"><Icon name="git" size={11} /> github.com/annguyen</span>
        </div>
      </div>
      <div className="col" style={{alignItems: "flex-end", gap: 4}}>
        <div className="kicker">ĐIỂM TỔNG</div>
        <div style={{fontSize: 36, fontWeight: 600, fontFamily: "var(--font-mono)", letterSpacing: "-0.02em"}}>3,842 <span style={{color: "var(--fg-muted)", fontSize: 14}}>XP</span></div>
        <div className="row" style={{gap: 6, color: "var(--accent-strong)", fontSize: 12}}>
          <Spark />
          <span className="mono">+184 tuần này</span>
        </div>
      </div>
    </div>

    <div className="dash-grid" style={{marginTop: 20}}>
      <div className="col" style={{gap: 20}}>
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Bài đã giải gần đây</h3>
            <a className="muted" style={{fontSize: 12, cursor: "pointer"}}>Tất cả →</a>
          </div>
          <table className="tbl">
            <thead>
              <tr><th>Bài toán</th><th>Cấp độ</th><th>Điểm</th><th>Ngày</th><th></th></tr>
            </thead>
            <tbody>
              {[
                ["URL Shortener", "Junior",  82, "Hôm nay"],
                ["Notification System", "Junior", 91, "2 ngày trước"],
                ["Rate Limiter", "Middle", 74, "1 tuần trước"],
                ["News Feed", "Middle", 68, "1 tuần trước"],
                ["Auth Service", "Fresher", 96, "2 tuần trước"],
              ].map((r, i) => (
                <tr key={i}>
                  <td><b>{r[0]}</b></td>
                  <td><LevelChip level={r[1]} /></td>
                  <td className="mono">
                    <span style={{color: r[2] >= 85 ? "var(--ok)" : r[2] >= 70 ? "var(--warn)" : "var(--bad)"}}>{r[2]}</span>
                    <span className="faint"> / 100</span>
                  </td>
                  <td className="muted">{r[3]}</td>
                  <td style={{textAlign: "right"}}><Icon name="chevron" size={12} className="faint" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Hoạt động 6 tháng</h3>
            <span className="kicker">148 LẦN LUYỆN</span>
          </div>
          <Heatmap />
        </div>
      </div>

      <div className="col" style={{gap: 20}}>
        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Huy hiệu</h3>
          </div>
          <div className="row" style={{flexWrap: "wrap", gap: 12}}>
            {[
              { n: "First Solve",  c: "var(--ok)",       i: "check" },
              { n: "10-day streak", c: "var(--warn)",     i: "flame" },
              { n: "Cache master", c: "var(--accent-strong)", i: "boltZap" },
              { n: "API Pro",      c: "var(--plum)",     i: "api" },
              { n: "?",            c: "var(--fg-faint)", i: "shield", locked: true },
              { n: "?",            c: "var(--fg-faint)", i: "git",    locked: true },
            ].map((b, i) => (
              <div key={i} style={{textAlign: "center", flex: "1 1 30%", opacity: b.locked ? 0.4 : 1}}>
                <div style={{width: 48, height: 48, borderRadius: 12, margin: "0 auto", display: "grid", placeItems: "center", background: "var(--surface-2)", border: "1px solid var(--line)", color: b.c}}>
                  <Icon name={b.i} size={20} stroke={1.5} />
                </div>
                <div style={{fontSize: 11.5, marginTop: 6, color: "var(--fg-muted)"}}>{b.n}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card__head">
            <h3 className="card__title">Mục tiêu mùa này</h3>
            <span className="kicker">3/4 ĐÃ XONG</span>
          </div>
          <div className="col" style={{gap: 12}}>
            {[
              ["Hoàn thành 10 bài Junior", 10, 10],
              ["Đạt streak 14 ngày", 12, 14],
              ["Vẽ HLD cho 5 bài Middle", 3, 5],
              ["Review 3 giải pháp cộng đồng", 4, 3],
            ].map(([t, v, m], i) => (
              <div key={i}>
                <div className="row" style={{justifyContent: "space-between", fontSize: 13, marginBottom: 4}}>
                  <span>{t}</span><span className="mono muted">{v}/{m}</span>
                </div>
                <div className={"meter" + (v >= m ? " meter--green" : "")}>
                  <i style={{width: Math.min(100, (v / m) * 100) + "%"}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// =====================================================
// SOLUTION DETAIL (a sample solution from the library)
// =====================================================
const SD_SECTIONS = [
  { id: "overview",  n: "00", t: "Overview" },
  { id: "fr",        n: "01", t: "Functional Reqs" },
  { id: "nfr",       n: "02", t: "Non-Functional Reqs" },
  { id: "capacity",  n: "03", t: "Capacity Estimation" },
  { id: "hld",       n: "04", t: "High-Level Design" },
  { id: "api",       n: "05", t: "API Design" },
  { id: "db",        n: "06", t: "Database Schema" },
  { id: "flow",      n: "07", t: "Data Flow" },
  { id: "scale",     n: "08", t: "Scalability" },
  { id: "tradeoffs", n: "09", t: "Trade-offs" },
  { id: "discussion", n: "10", t: "Thảo luận" },
];

const SolutionDetail = ({ setRoute }) => {
  const [active, setActive] = useState("overview");

  // simple scroll-spy
  React.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    SD_SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="page" data-screen-label="08 Solution Detail">
      <div className="page__crumbs">
        <a onClick={() => setRoute("library")} style={{cursor: "pointer", color: "var(--accent-strong)"}}>Library</a>
        <span className="sep">/</span>
        <span>Junior · URL Shortener</span>
        <span className="sep">/</span>
        <span style={{color: "var(--fg)"}}>Bài giải của Đức Phạm</span>
      </div>

      {/* HERO */}
      <div className="sd-hero">
        <div className="sd-hero__grid" />
        <div className="row" style={{gap: 8, flexWrap: "wrap"}}>
          <LevelChip level="Junior" />
          <span className="badge"><Icon name="clock" size={11} /> đọc ~12 phút</span>
          <span className="badge badge--blue"><Icon name="check" size={11} /> 12 sections đầy đủ</span>
          <span className="badge badge--plum">Bài tuần 24 · 2026</span>
          <span className="badge badge--green"><Icon name="star" size={11} /> Editor's pick</span>
        </div>
        <h1>URL Shortener — bit.ly</h1>
        <p className="lede">
          Bài giải hoàn chỉnh cho hệ thống rút gọn URL phục vụ 10M người dùng hằng ngày, p99 redirect &lt; 50ms.
          Tập trung phân tích trade-off giữa <b style={{color: "var(--fg)"}}>counter + Base62</b> và <b style={{color: "var(--fg)"}}>hash MD5</b>,
          chiến lược cache nóng và sharding theo prefix.
        </p>

        <div className="sd-author">
          <div className="av">ĐP</div>
          <div className="meta">
            <b>Đức Phạm</b>
            <span className="expert-tag">Expert</span>
            <small>Senior Backend Engineer · ex-Tiki, Shopee · 6 năm kinh nghiệm</small>
          </div>
          <button className="btn btn--sm"><Icon name="user" size={12} /> Theo dõi</button>
          <button className="btn btn--sm btn--primary"><Icon name="play" size={12} /> Thử bài này</button>
        </div>

        <div className="sd-stats">
          <div><div className="lbl">Rating</div><div className="val">4.8 <span>/ 5</span></div></div>
          <div><div className="lbl">Lượt xem</div><div className="val">8,247</div></div>
          <div><div className="lbl">Đánh giá</div><div className="val">412</div></div>
          <div><div className="lbl">Bookmark</div><div className="val">1,508</div></div>
          <div><div className="lbl">Đã thảo luận</div><div className="val">86 <span>bình luận</span></div></div>
          <div><div className="lbl">Cập nhật</div><div className="val" style={{fontSize: 14, paddingTop: 6}}>10 / 04 / 2026</div></div>
        </div>
      </div>

      {/* MAIN LAYOUT: TOC + content + rail */}
      <div className="sd-layout">

        {/* Anchor TOC */}
        <nav className="sd-toc">
          <div className="sd-toc__head">Mục lục</div>
          {SD_SECTIONS.map(s => (
            <a key={s.id} href={"#" + s.id} className={active === s.id ? "active" : ""}>
              <span className="n">{s.n}</span>
              <span>{s.t}</span>
            </a>
          ))}
          <div style={{padding: "12px 14px", marginTop: 8}}>
            <div className="meter meter--thin"><i style={{width: "25%"}} /></div>
            <div className="faint" style={{fontSize: 11, marginTop: 4, fontFamily: "var(--font-mono)"}}>tiến độ đọc — 25%</div>
          </div>
        </nav>

        {/* Content */}
        <main>
          {/* 00 Overview */}
          <section id="overview" className="sd-section">
            <h2><span className="num">00</span> Overview</h2>
            <p className="sub">Bối cảnh và mục tiêu thiết kế.</p>
            <p style={{lineHeight: 1.7, fontSize: 14}}>
              Hệ thống rút gọn URL biến những đường dẫn dài thành mã ngắn 7 ký tự, cho phép truy cập nhanh và phân tích lưu lượng.
              Mục tiêu chính là <b>độ trễ cực thấp khi redirect</b> và khả năng chịu được lưu lượng đột biến — ví dụ một mã được chia sẻ
              lên mạng xã hội có thể tạo ra hàng triệu click trong vài phút.
            </p>
            <div className="sd-callout">
              <b>TL;DR.</b> Hệ thống stateless phía app, ghi đồng bộ vào Postgres sharded theo hash(code), đọc qua Redis cluster với hit rate &gt; 95%, click events đi qua Kafka để phân tích bất đồng bộ.
            </div>
          </section>

          {/* 01 FRs */}
          <section id="fr" className="sd-section">
            <h2><span className="num">01</span> Functional Requirements</h2>
            <p className="sub">Hệ thống PHẢI làm được gì.</p>
            <ul className="req-list">
              {FRS.map(r => (
                <li key={r.num}>
                  <span className="num">{r.num}</span>
                  <div><strong>{r.title}.</strong> <span className="muted">{r.body}</span></div>
                </li>
              ))}
            </ul>
          </section>

          {/* 02 NFRs */}
          <section id="nfr" className="sd-section">
            <h2><span className="num">02</span> Non-Functional Requirements</h2>
            <p className="sub">Hệ thống PHẢI tốt đến mức nào.</p>
            <ul className="req-list">
              {NFRS.map(r => (
                <li key={r.num}>
                  <span className="num">{r.num}</span>
                  <div>
                    <strong>{r.title}.</strong> <span className="muted">{r.body}</span>
                    <div style={{marginTop: 4}}>
                      <span className="badge badge--blue">{r.v}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 03 Capacity */}
          <section id="capacity" className="sd-section">
            <h2><span className="num">03</span> Capacity Estimation</h2>
            <p className="sub">Tính dung lượng và throughput từ các giả định ban đầu.</p>
            <div className="row" style={{gap: 12, flexWrap: "wrap", marginBottom: 14}}>
              {SRS.map(x => (
                <div className="stat" key={x.k} style={{flex: "1 1 180px"}}>
                  <div className="stat__kicker">{x.k}</div>
                  <div className="stat__value" style={{fontSize: 20, fontFamily: "var(--font-mono)"}}>{x.v}</div>
                </div>
              ))}
            </div>
            <CodeBlock html={`<span class="c"># Storage</span>
<span class="p">records_per_year</span> = 100_000_000 × 365 = <span class="n">36.5B</span>
<span class="p">bytes_per_record</span> = <span class="n">500</span>
<span class="p">storage</span> ≈ <span class="n">18.25 TB</span>     <span class="c"># × 3 replicas → ~55 TB</span>

<span class="c"># Throughput peak (×3 burst)</span>
<span class="p">read_qps</span>  = (100M × 100) / 86400 × 3 ≈ <span class="n">345K</span>
<span class="p">write_qps</span> = 100M / 86400 × 3          ≈ <span class="n">3.5K</span>`} />
          </section>

          {/* 04 HLD */}
          <section id="hld" className="sd-section">
            <h2><span className="num">04</span> High-Level Design</h2>
            <p className="sub">Kiến trúc tổng thể: Client → Gateway → Service → Cache / DB / Kafka.</p>

            <div className="canvas-wrap" style={{height: 460}}>
              <div className="canvas-grid" />
              <svg style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}>
                <defs>
                  <marker id="arrSd" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 z" fill="oklch(0.70 0.165 250)" />
                  </marker>
                  <marker id="arrSd2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 z" fill="oklch(0.45 0.012 255)" />
                  </marker>
                </defs>
                <path d="M150,160 L260,160" className="svg-arrow svg-arrow-active" markerEnd="url(#arrSd)" />
                <path d="M380,160 L490,160" className="svg-arrow svg-arrow-active" markerEnd="url(#arrSd)" />
                <path d="M610,160 L720,160" className="svg-arrow svg-arrow-active" markerEnd="url(#arrSd)" />
                <path d="M555,190 Q555,240 405,240 L405,280" className="svg-arrow" markerEnd="url(#arrSd2)" />
                <path d="M780,190 L780,280" className="svg-arrow" markerEnd="url(#arrSd2)" />
                <path d="M820,310 Q900,310 900,180" className="svg-arrow" markerEnd="url(#arrSd2)" strokeDasharray="3,3" />
                <path d="M555,310 Q555,360 555,390" className="svg-arrow" markerEnd="url(#arrSd2)" />

                <text x="200" y="150" className="svg-label">HTTPS</text>
                <text x="430" y="150" className="svg-label">REST</text>
                <text x="650" y="150" className="svg-label">redis-cli</text>
                <text x="560" y="220" className="svg-label">cache miss</text>
                <text x="790" y="240" className="svg-label">writes</text>
                <text x="565" y="375" className="svg-label">click events</text>
              </svg>

              <div className="node node--client" style={{top: 145, left: 70}}>
                <span className="glyph">U</span>
                <div><b>Client</b><small>browser / SDK</small></div>
              </div>
              <div className="node" style={{top: 145, left: 270}}>
                <span className="glyph">GW</span>
                <div><b>API Gateway</b><small>TLS · auth · rate-limit</small></div>
              </div>
              <div className="node" style={{top: 145, left: 500}}>
                <span className="glyph">SVC</span>
                <div><b>Shorten Service</b><small>stateless · 8 pods</small></div>
              </div>
              <div className="node node--cache" style={{top: 145, left: 730}}>
                <span className="glyph">$</span>
                <div><b>Redis Cluster</b><small>3 shards · LRU</small></div>
              </div>
              <div className="node node--db" style={{top: 290, left: 340}}>
                <span className="glyph">DB</span>
                <div><b>Postgres Primary</b><small>sharded by hash(code)</small></div>
              </div>
              <div className="node node--db" style={{top: 290, left: 720}}>
                <span className="glyph">DB</span>
                <div><b>Read Replicas</b><small>×3 · async repl.</small></div>
              </div>
              <div className="node node--queue" style={{top: 390, left: 500}}>
                <span className="glyph">Q</span>
                <div><b>Kafka — analytics</b><small>click events</small></div>
              </div>
            </div>

            <div className="sd-callout" style={{marginTop: 18}}>
              <b>Vì sao chọn Postgres thay vì NoSQL?</b> Lookup mã ngắn là truy vấn PK — Postgres làm rất tốt với ~50 µs cho key đã cache. Quan hệ với <code>users</code> và analytics dễ join. Khi vượt 10× tải dự kiến, chuyển sang Cassandra/ScyllaDB cho click_events, giữ Postgres cho metadata.
            </div>
          </section>

          {/* 05 API */}
          <section id="api" className="sd-section">
            <h2><span className="num">05</span> API Design</h2>
            <p className="sub">REST endpoints chính. Mọi request đều mang JWT trong Authorization header.</p>
            <div className="col" style={{gap: 8}}>
              {[
                { m: "POST", c: "post",   p: "/api/v1/urls",                 d: "Tạo mã ngắn từ URL dài",     res: "201" },
                { m: "GET",  c: "get",    p: "/r/{code}",                    d: "Redirect 301 về URL gốc",    res: "301" },
                { m: "GET",  c: "get",    p: "/api/v1/urls/{code}/clicks",  d: "Thống kê click theo giờ",    res: "200" },
                { m: "DELETE", c: "delete", p: "/api/v1/urls/{code}",        d: "Vô hiệu hoá mã ngắn",        res: "204" },
              ].map((r, i) => (
                <div className="api-row" key={i}>
                  <span className={"api-method m-" + r.c}>{r.m}</span>
                  <div>
                    <span className="api-path">
                      {r.p.split("/").map((seg, j) => seg.startsWith("{") ? <span key={j} className="var">/{seg}</span> : (j === 0 ? "" : "/" + seg))}
                    </span>
                    <small>{r.d}</small>
                  </div>
                  <span className="badge mono">{r.res}</span>
                </div>
              ))}
            </div>
            <CodeBlock html={`<span class="k">POST</span> /api/v1/urls
<span class="k">Content-Type</span>: <span class="s">application/json</span>

{
  <span class="p">"url"</span>: <span class="s">"https://example.com/very/long/path"</span>,
  <span class="p">"alias"</span>: <span class="s">"my-link"</span>,
  <span class="p">"ttl_days"</span>: <span class="n">90</span>
}

<span class="c">// 201 Created — average 18ms p95</span>
{
  <span class="p">"code"</span>: <span class="s">"aZ8kQp1"</span>,
  <span class="p">"short_url"</span>: <span class="s">"https://sd.link/aZ8kQp1"</span>,
  <span class="p">"expires_at"</span>: <span class="s">"2026-08-13T00:00:00Z"</span>
}`} />
          </section>

          {/* 06 DB */}
          <section id="db" className="sd-section">
            <h2><span className="num">06</span> Database Schema</h2>
            <p className="sub">PostgreSQL sharded theo <code>hash(code) % 32</code>. Click events partition theo tháng.</p>
            <div className="schema-grid">
              <div className="schema-table">
                <h5>urls</h5>
                <ul>
                  <li className="pk"><span className="name">code</span><span className="type">varchar(7) PK</span></li>
                  <li><span className="name">long_url</span><span className="type">text</span></li>
                  <li className="fk"><span className="name">user_id</span><span className="type">uuid</span></li>
                  <li><span className="name">expires_at</span><span className="type">timestamptz</span></li>
                  <li><span className="name">created_at</span><span className="type">timestamptz</span></li>
                  <li><span className="name">is_active</span><span className="type">boolean</span></li>
                </ul>
              </div>
              <div className="schema-table">
                <h5>click_events</h5>
                <ul>
                  <li className="pk"><span className="name">id</span><span className="type">bigserial PK</span></li>
                  <li className="fk"><span className="name">code</span><span className="type">varchar(7)</span></li>
                  <li><span className="name">ts</span><span className="type">timestamptz</span></li>
                  <li><span className="name">country</span><span className="type">char(2)</span></li>
                  <li><span className="name">referrer</span><span className="type">text</span></li>
                </ul>
              </div>
              <div className="schema-table">
                <h5>users</h5>
                <ul>
                  <li className="pk"><span className="name">id</span><span className="type">uuid PK</span></li>
                  <li><span className="name">email</span><span className="type">citext UNQ</span></li>
                  <li><span className="name">plan</span><span className="type">enum</span></li>
                  <li><span className="name">quota_per_day</span><span className="type">int</span></li>
                </ul>
              </div>
            </div>
            <CodeBlock html={`<span class="k">CREATE INDEX</span> idx_urls_user_active <span class="k">ON</span> urls(user_id) <span class="k">WHERE</span> is_active;
<span class="k">CREATE INDEX</span> idx_clicks_code_ts  <span class="k">ON</span> click_events(code, ts <span class="k">DESC</span>);

<span class="c">-- partition click_events by month, retention 24m</span>
<span class="k">CREATE TABLE</span> click_events_2026_05 <span class="k">PARTITION OF</span> click_events
  <span class="k">FOR VALUES FROM</span> ('2026-05-01') <span class="k">TO</span> ('2026-06-01');`} />
          </section>

          {/* 07 Data Flow */}
          <section id="flow" className="sd-section">
            <h2><span className="num">07</span> Data Flow — một click đi đâu</h2>
            <p className="sub">Đường đi của request <code>GET /r/aZ8kQp1</code> từ click đến khi nhận 301.</p>

            <div className="card" style={{padding: 0, overflow: "hidden"}}>
              <svg viewBox="0 0 900 420" style={{width: "100%", display: "block"}}>
                <defs>
                  <marker id="arrf2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 z" fill="oklch(0.70 0.165 250)" />
                  </marker>
                </defs>
                {[
                  ["Client",   80],
                  ["CDN",     220],
                  ["Gateway", 360],
                  ["Service", 500],
                  ["Cache",   640],
                  ["DB",      780],
                ].map(([n, x], i) => (
                  <g key={i}>
                    <rect x={x - 50} y="20" width="100" height="32" rx="6" fill="oklch(0.22 0.008 255)" stroke="oklch(0.30 0.010 255)" />
                    <text x={x} y="40" textAnchor="middle" fill="oklch(0.96 0.004 255)" fontSize="12">{n}</text>
                    <line x1={x} y1="52" x2={x} y2="390" stroke="oklch(0.27 0.010 255)" strokeDasharray="4,4" />
                  </g>
                ))}
                {[
                  ["GET /r/abc1234",         80, 220,  90],
                  ["forward (miss CDN)",    220, 360, 130],
                  ["validate + rate-limit", 360, 500, 170],
                  ["GET code:abc1234",      500, 640, 210],
                  ["[MISS]",                640, 500, 240, true],
                  ["SELECT long_url",       500, 780, 280],
                  ["row",                   780, 500, 320, true],
                  ["301 + Location",        500,  80, 360],
                ].map(([t, x1, x2, y, dashed], i) => {
                  const left = Math.min(x1, x2), right = Math.max(x1, x2);
                  const dir = x2 > x1 ? 1 : -1;
                  return (
                    <g key={i}>
                      <line x1={x1} y1={y} x2={x2 - dir * 6} y2={y}
                        stroke="oklch(0.70 0.165 250)" strokeWidth="1.5"
                        strokeDasharray={dashed ? "4,4" : "0"}
                        markerEnd="url(#arrf2)" />
                      <text x={(left + right) / 2} y={y - 6} textAnchor="middle"
                            fontFamily="var(--font-mono)" fontSize="11"
                            fill="oklch(0.72 0.010 255)">{t}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <p className="muted" style={{fontSize: 13, marginTop: 12, lineHeight: 1.6}}>
              Khi cache miss xảy ra, service đọc từ DB rồi <b>ghi ngược lại cache với TTL 1 giờ</b>. Để tránh thundering herd
              khi key hết hạn đồng loạt (ví dụ link viral), chúng ta dùng <b>jittered TTL</b> trong khoảng ±10%.
            </p>
          </section>

          {/* 08 Scalability */}
          <section id="scale" className="sd-section">
            <h2><span className="num">08</span> Scalability</h2>
            <p className="sub">Khi traffic tăng 10× → 100×, đâu là điểm yếu?</p>
            <div className="col" style={{gap: 10}}>
              {[
                ["Bottleneck #1 — DB write", "Sharding 32 shard theo hash(code). Khi vượt → nhân lên 64.", "Hiện tại 1.2K wps, ngưỡng shard ~3K wps."],
                ["Bottleneck #2 — Hot keys", "Trên Redis dùng key splitting: aZ8kQp1 → aZ8kQp1#0, aZ8kQp1#1, ... 8 phân mảnh tải.", "Áp dụng khi 1 key vượt 2K rps."],
                ["Bottleneck #3 — Analytics fan-in", "Kafka 16 partition, consumer group 4 instance, throughput 100K events/s.", "Kích hoạt khi peak > 50K/s."],
              ].map(([t, b, h], i) => (
                <div key={i} style={{padding: 14, background: "var(--card)", border: "1px solid var(--line-soft)", borderRadius: "var(--r-md)"}}>
                  <div style={{fontWeight: 600, fontSize: 13.5, marginBottom: 4}}>{t}</div>
                  <div className="muted" style={{fontSize: 13, lineHeight: 1.55}}>{b}</div>
                  <div style={{fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-faint)", marginTop: 6}}>{h}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 09 Trade-offs */}
          <section id="tradeoffs" className="sd-section">
            <h2><span className="num">09</span> Trade-offs</h2>
            <p className="sub">Lựa chọn ID generation. Mỗi phương án có ưu điểm và nhược điểm khác nhau.</p>

            <div className="tradeoff-table">
              <div>Phương án</div>
              <div>Ưu điểm</div>
              <div>Nhược điểm</div>

              <div className="winner">
                <div className="approach">Counter + Base62</div>
              </div>
              <div className="winner">
                <span className="pro">+ ID duy nhất, ngắn 7 ký tự</span><br/>
                <span className="pro">+ Không cần lookup trùng</span><br/>
                <span className="pro">+ Cache friendly (sequential)</span>
              </div>
              <div className="winner">
                <span className="con">− Cần distributed counter (Redis INCR / Snowflake)</span><br/>
                <span className="con">− Lộ thứ tự tạo</span>
              </div>

              <div>
                <div className="approach">Hash MD5 / SHA</div>
              </div>
              <div>
                <span className="pro">+ Hoàn toàn stateless</span><br/>
                <span className="pro">+ Idempotent — cùng URL → cùng code</span>
              </div>
              <div>
                <span className="con">− Phải xử lý collision</span><br/>
                <span className="con">− Cần lookup trùng trước khi insert</span>
              </div>

              <div>
                <div className="approach">UUID v7 + Base62</div>
              </div>
              <div>
                <span className="pro">+ Global unique, không cần coordinator</span><br/>
                <span className="pro">+ Time-sortable</span>
              </div>
              <div>
                <span className="con">− Dài 22 ký tự (cần cắt)</span><br/>
                <span className="con">− Cắt → collision quay lại</span>
              </div>
            </div>

            <div className="sd-callout" style={{marginTop: 18}}>
              <b>Chọn Counter + Base62</b> vì hệ thống có centralized write (qua Kafka write-ahead), dễ triển khai Snowflake. Việc lộ thứ tự tạo không phải vấn đề bảo mật trong domain này — nếu cần riêng tư hơn, đảo bit cuối hoặc dùng custom alias.
            </div>
          </section>

          {/* 10 Discussion */}
          <section id="discussion" className="sd-section">
            <h2><span className="num">10</span> Thảo luận <span className="muted" style={{fontSize: 14, fontWeight: 400}}>(86)</span></h2>
            <p className="sub">Phản hồi từ cộng đồng. Chỉ thấy được sau khi bạn đã hoàn thành bài này.</p>

            <div className="cmt-compose">
              <div className="comment-av" style={{width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), var(--plum))", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 600}}>AN</div>
              <div>
                <textarea className="textarea" placeholder="Đặt câu hỏi hoặc chia sẻ góc nhìn của bạn..." rows={2} />
                <div className="row" style={{marginTop: 8, justifyContent: "space-between"}}>
                  <span className="faint" style={{fontSize: 12}}>Hỗ trợ Markdown · <code className="mono">``` </code> cho code</span>
                  <button className="btn btn--primary btn--sm"><Icon name="check" size={12} /> Gửi</button>
                </div>
              </div>
            </div>

            {[
              { a: "LT", n: "Linh Trần", t: "3 ngày trước", b: <>Phần <code>jittered TTL</code> rất hay — mình từng dính thundering herd ở Tiki khi key hết hạn đúng giờ promo. Bổ sung thêm <code>SETEX</code> + Lua script để atomic cho phần backfill?</>, votes: 24 },
              { a: "MN", n: "Mai Nguyễn", t: "5 ngày trước", b: <>Sao không dùng Cassandra ngay từ đầu? Theo mình write-heavy như analytics fit Cassandra hơn Postgres.</>, votes: 12 },
              { a: "ĐP", n: "Đức Phạm", expert: true, t: "5 ngày trước", b: <>@Mai Nguyễn — Postgres giữ metadata (urls + users) vì có nhiều join + transactional. <b>click_events</b> mới là phần write-heavy và mình đã đề xuất chuyển sang Cassandra khi vượt 50K events/s ở mục Scalability. Lúc 100M URL / ngày Postgres vẫn ổn nếu sharded đúng.</>, votes: 31 },
              { a: "KL", n: "Khoa Lê", t: "1 tuần trước", b: <>Section 09 thiếu mục so sánh chi phí. Counter + Base62 cần Redis INCR — phụ thuộc thêm 1 component, tính HA không?</>, votes: 8 },
            ].map((c, i) => (
              <div className="comment" key={i}>
                <div className="av">{c.a}</div>
                <div>
                  <div className="comment__head">
                    <b>{c.n}</b>
                    {c.expert && <span className="expert-tag">Tác giả</span>}
                    <time>{c.t}</time>
                  </div>
                  <div className="comment__body">{c.b}</div>
                  <div className="comment__actions">
                    <span>▲ {c.votes}</span>
                    <span>Trả lời</span>
                    <span>Trích dẫn</span>
                  </div>
                </div>
              </div>
            ))}

            <div style={{textAlign: "center", marginTop: 16}}>
              <button className="btn btn--sm">Xem 82 bình luận còn lại</button>
            </div>
          </section>
        </main>

        {/* Right rail */}
        <aside className="sd-rail">
          <div className="card">
            <div className="card__head">
              <h3 className="card__title">Hành động</h3>
            </div>
            <div className="col" style={{gap: 8}}>
              <button className="btn btn--primary" style={{justifyContent: "center"}}>
                <Icon name="play" size={13} /> Thử giải bài này
              </button>
              <button className="btn" style={{justifyContent: "center"}}>
                <Icon name="pin" size={13} /> Lưu vào bookmark
              </button>
              <div className="row" style={{gap: 8}}>
                <button className="btn btn--sm" style={{flex: 1, justifyContent: "center"}}>
                  <Icon name="share" size={12} /> Chia sẻ
                </button>
                <button className="btn btn--sm" style={{flex: 1, justifyContent: "center"}}>
                  <Icon name="download" size={12} /> PDF
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card__head">
              <h3 className="card__title">Bạn thấy bài này thế nào?</h3>
            </div>
            <div style={{textAlign: "center", padding: "12px 0"}}>
              <div style={{display: "flex", justifyContent: "center", gap: 6, marginBottom: 10}}>
                {[1,2,3,4,5].map(i => (
                  <Icon key={i} name="star" size={22} stroke={1.5} className="" />
                ))}
              </div>
              <div className="faint" style={{fontSize: 12, fontFamily: "var(--font-mono)"}}>4.8 / 5 · 412 đánh giá</div>
            </div>
            <div className="col" style={{gap: 4, marginTop: 6}}>
              {[
                ["5★", 78],
                ["4★", 18],
                ["3★", 3],
                ["2★", 1],
                ["1★", 0],
              ].map(([k, v]) => (
                <div className="row" key={k} style={{gap: 8, fontSize: 11.5, color: "var(--fg-muted)", fontFamily: "var(--font-mono)"}}>
                  <span style={{width: 20}}>{k}</span>
                  <div className="meter meter--thin" style={{flex: 1}}><i style={{width: v + "%"}} /></div>
                  <span style={{width: 28, textAlign: "right"}}>{v}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card__head">
              <h3 className="card__title">Tags</h3>
            </div>
            <div className="tags">
              {["URL Shortener", "Cache", "ID Generation", "Sharding", "Postgres", "Redis", "Kafka", "Base62"].map(t => (
                <span className="badge" key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card__head">
              <h3 className="card__title">Bài liên quan</h3>
            </div>
            <div className="col" style={{gap: 2}}>
              {[
                { thumb: "TW", t: "Designing Twitter", m: "Senior · 12.4k views" },
                { thumb: "RL", t: "Distributed Rate Limiter", m: "Middle · 5.5k views" },
                { thumb: "TK", t: "Top-K Trending Hashtags", m: "Middle · 3.9k views" },
                { thumb: "CR", t: "Web Crawler", m: "Senior · 4.2k views" },
              ].map((r, i) => (
                <div className="related-card" key={i} onClick={() => setRoute("solution")}>
                  <div className="thumb">{r.thumb}</div>
                  <div className="info">
                    <b>{r.t}</b>
                    <small>{r.m}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

Object.assign(window, { AuthScreen, Dashboard, Challenges, ChallengeDetail, EditorScreen, Library, SolutionDetail, Profile });


// ===== app.jsx =====
/* global React, ReactDOM, useState */

const ROUTES = ["auth", "dashboard", "challenges", "challenge", "editor", "library", "solution", "profile"];

// Map route name → page URL. Each page sets window.__INITIAL_ROUTE__ before loading the bundle.
const PAGE_URL = (r) => `${r}.html`;

const App = () => {
  // The initial screen is whichever HTML page we are on. App.html legacy mode (no window.__INITIAL_ROUTE__)
  // falls back to localStorage so the all-in-one preview keeps working.
  const initial = window.__INITIAL_ROUTE__ ||
    (typeof localStorage !== "undefined" ? localStorage.getItem("sysdesign:route") : null);
  const [route, _setRoute] = useState(ROUTES.includes(initial) ? initial : "auth");

  const setRoute = (r) => {
    if (!ROUTES.includes(r)) return;
    // If we're hosted as multi-page (each screen its own .html), do real navigation.
    if (window.__INITIAL_ROUTE__) {
      window.location.href = PAGE_URL(r);
      return;
    }
    // Single-page fallback.
    _setRoute(r);
    try { localStorage.setItem("sysdesign:route", r); } catch (e) {}
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (route === "auth") {
    return <AuthScreen onLogin={() => setRoute("dashboard")} />;
  }

  return (
    <div className="app">
      <TopNav route={route} setRoute={setRoute} />
      {route === "dashboard"  && <Dashboard       setRoute={setRoute} />}
      {route === "challenges" && <Challenges      setRoute={setRoute} />}
      {route === "challenge"  && <ChallengeDetail setRoute={setRoute} />}
      {route === "editor"     && <EditorScreen    setRoute={setRoute} />}
      {route === "library"    && <Library         setRoute={setRoute} />}
      {route === "solution"   && <SolutionDetail  setRoute={setRoute} />}
      {route === "profile"    && <Profile         setRoute={setRoute} />}

      {/* Hide the floating jumper in multi-page mode — TopNav links handle navigation. */}
      {!window.__INITIAL_ROUTE__ && <ScreenJumper route={route} setRoute={setRoute} />}
    </div>
  );
};

const ScreenJumper = ({ route, setRoute }) => {
  const [open, setOpen] = useState(false);
  const labels = {
    auth: "Auth", dashboard: "Dashboard", challenges: "Challenges",
    challenge: "Challenge", editor: "Editor",
    library: "Library", solution: "Solution Detail",
    profile: "Profile",
  };
  return (
    <div style={{position: "fixed", bottom: 16, right: 16, zIndex: 50}}>
      {open && (
        <div style={{
          background: "oklch(0.21 0.008 255 / 0.96)",
          backdropFilter: "blur(8px)",
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: 8,
          marginBottom: 8,
          boxShadow: "0 24px 48px -12px oklch(0 0 0 / 0.6)",
          minWidth: 200,
        }}>
          <div style={{fontFamily: "var(--font-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--fg-faint)", padding: "4px 8px"}}>
            Chuyển nhanh màn hình
          </div>
          {ROUTES.map(r => (
            <button key={r}
              onClick={() => { setRoute(r); setOpen(false); }}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                width: "100%", padding: "8px 10px",
                background: route === r ? "var(--surface-2)" : "transparent",
                border: 0, borderRadius: 6,
                color: "var(--fg)", fontSize: 13, fontFamily: "inherit",
                cursor: "pointer", textAlign: "left",
              }}>
              <span>{labels[r]}</span>
              <span style={{fontFamily: "var(--font-mono)", color: "var(--fg-faint)", fontSize: 11}}>{ROUTES.indexOf(r) + 1}</span>
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: "var(--accent)", color: "oklch(0.18 0.01 255)",
          border: "1px solid oklch(0.65 0.17 250)",
          borderRadius: 999, padding: "10px 16px",
          fontSize: 13, fontWeight: 600, fontFamily: "inherit",
          cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
          boxShadow: "0 8px 24px -8px var(--accent-glow)",
        }}>
        <span style={{fontFamily: "var(--font-mono)", fontSize: 11, opacity: 0.7}}>{ROUTES.indexOf(route) + 1}/{ROUTES.length}</span>
        {labels[route]}
        <span style={{transform: open ? "rotate(180deg)" : "none", transition: "transform .15s"}}>▾</span>
      </button>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

