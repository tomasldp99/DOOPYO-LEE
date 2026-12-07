import { adminSelection, landing } from "./landing.mjs";

const origin = "https://innovation-maturity-insight.tomasldp.chatgpt.site";
const memberNavigation = `<script id="innovation-member-navigation">
(() => {
  const menuSelector = ".admin-section-menu";
  const attach = () => {
    const menu = document.querySelector(menuSelector);
    if (!menu || menu.querySelector("[data-member-menu]")) return;
    const [dashboard, participants] = menu.querySelectorAll(":scope > button");
    if (!dashboard || !participants) return;
    dashboard.textContent = "관리자 대시보드";
    participants.textContent = "회원 리스트";
    const group = document.createElement("div");
    group.dataset.memberMenu = "";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "회원관리");
    const approvals = document.createElement("button");
    approvals.type = "button";
    approvals.textContent = "회원관리";
    approvals.addEventListener("click", () => {
      const openApprovals = () => {
        const tab = [...document.querySelectorAll(".admin-tabs > button")]
          .find(button => button.textContent.trim().startsWith("가입 승인"));
        if (!tab) return false;
        tab.click();
        return true;
      };
      if (!dashboard.classList.contains("on")) dashboard.click();
      if (!openApprovals()) {
        const retry = new MutationObserver(() => {
          if (openApprovals()) retry.disconnect();
        });
        retry.observe(menu.parentNode, { childList:true, subtree:true });
        setTimeout(() => retry.disconnect(), 2000);
      }
    });
    group.append(approvals);
    menu.insertBefore(group, participants);
    const listProxy = document.createElement("button");
    listProxy.type = "button";
    listProxy.textContent = "회원 리스트";
    listProxy.className = "member-list-link";
    listProxy.addEventListener("click", () => participants.click());
    group.append(listProxy);
    participants.hidden = true;
    const sync = () => {
      const selected = participants.classList.contains("on");
      listProxy.classList.toggle("on", selected);
      listProxy.setAttribute("aria-pressed", String(selected));
      const active = document.querySelector(".admin-tabs > button.on");
      const managing = dashboard.classList.contains("on") && Boolean(active?.textContent.trim().startsWith("가입 승인"));
      approvals.classList.toggle("on", managing);
      approvals.setAttribute("aria-pressed", String(managing));
    };
    sync();
    const stateObserver = new MutationObserver(sync);
    stateObserver.observe(menu.parentNode, { childList:true, subtree:true, attributes:true, attributeFilter:["class"] });
  };
  const attachSidebar = () => {
    const admin = [...document.querySelectorAll(".shell > aside nav > button")]
      .find(button => [...button.childNodes].some(node => node.nodeType === 3 && node.textContent.trim() === "관리자"));
    if (!admin || admin.parentElement.querySelector("[data-member-shortcuts]")) return;
    const shortcuts = document.createElement("div");
    shortcuts.dataset.memberShortcuts = "";
    shortcuts.setAttribute("role", "group");
    shortcuts.setAttribute("aria-label", "관리자 회원관리");
    const open = (label) => {
      const select = () => {
        const target = [...document.querySelectorAll(".admin-section-menu [data-member-menu] button")]
          .find(button => button.textContent === label);
        if (!target) return false;
        target.click();
        return true;
      };
      if (select()) return;
      const wait = new MutationObserver(() => {
        attach();
        if (select()) wait.disconnect();
      });
      wait.observe(document.body, { childList:true, subtree:true });
      setTimeout(() => wait.disconnect(), 2500);
      admin.click();
      const manage = [...document.querySelectorAll(".admin-primary-menu button")]
        .find(button => button.textContent === "관리자 메뉴");
      if (manage && !manage.classList.contains("on")) manage.click();
    };
    for (const label of ["회원관리", "회원 리스트"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => open(label));
      shortcuts.append(button);
    }
    admin.after(shortcuts);
  };
  const refresh = () => { attach(); attachSidebar(); };
  new MutationObserver(refresh).observe(document.body, { childList:true, subtree:true });
  refresh();
})();
</script>`;
const homeNavigation = `<script id="innovation-brand-home">
document.addEventListener("click", (event) => {
  const brand = event.target instanceof Element && event.target.closest(".shell > aside .brand-button");
  if (!brand) return;
  event.preventDefault();
  event.stopPropagation();
  window.location.assign("/");
}, true);
</script>`;
const motionStyles = `<style id="innovation-motion">
.access-page,.heading:has(+ .cycle) {
  position:relative;
  isolation:isolate;
  overflow:hidden;
  background:#f5f3ff;
}
.access-page::before,.heading:has(+ .cycle)::before,
.access-page::after,.heading:has(+ .cycle)::after {
  content:"";
  position:absolute;
  inset:-28%;
  pointer-events:none;
  z-index:-1;
}
.access-page::before,.heading:has(+ .cycle)::before {
  background:
    radial-gradient(ellipse at 22% 28%,#7de9ff 0%,transparent 38%),
    radial-gradient(ellipse at 76% 32%,#b48aff 0%,transparent 42%),
    radial-gradient(ellipse at 57% 79%,#ffaceb 0%,transparent 39%);
  animation:innovation-aurora 10s ease-in-out infinite alternate;
}
.access-page::after,.heading:has(+ .cycle)::after {
  opacity:.45;
  background:repeating-radial-gradient(ellipse at 78% 64%,transparent 0 27px,#6854c033 28px 29px,transparent 30px 46px);
  animation:innovation-orbits 13s ease-in-out infinite alternate;
}
.shell>main:has(.cycle) {
  background:
    radial-gradient(ellipse at 12% 12%,#c8dafa 0%,transparent 45%),
    radial-gradient(ellipse at 90% 32%,#ded4ff 0%,transparent 44%),
    #eef3fc;
}
.heading:has(+ .cycle) {
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,.86fr);
  grid-template-rows:1fr auto;
  align-items:end;
  min-height:clamp(245px,25vw,360px);
  padding:clamp(24px,4vw,54px);
  gap:18px clamp(24px,5vw,70px);
  border:1px solid #c1c6f3;
  border-radius:24px;
  background:#e1e9ff;
  box-shadow:0 18px 44px #283d8722;
}
.heading:has(+ .cycle)::before {
  opacity:.82;
  background:
    radial-gradient(ellipse at 18% 30%,#f9fcff 0%,transparent 52%),
    radial-gradient(ellipse at 70% 35%,#698bff 0%,transparent 49%),
    radial-gradient(ellipse at 41% 76%,#b890ff 0%,transparent 55%);
}
.heading:has(+ .cycle)::after {
  content:"";
  position:relative;
  inset:auto;
  z-index:0;
  order:2;
  grid-column:2;
  grid-row:1 / span 2;
  align-self:stretch;
  min-height:190px;
  opacity:1;
  border:2px solid #fff;
  border-radius:18px;
  background:#c6d7f4 url("/innovation-team.png") center 42% / cover no-repeat;
  box-shadow:0 14px 32px #192f7b38;
  animation:none;
}
.heading:has(+ .cycle)>div { align-self:center; }
.heading:has(+ .cycle) h1 {
  color:#151d43;
  font-size:clamp(1.85rem,3vw,3.25rem);
  line-height:1.14;
  word-break:keep-all;
  overflow-wrap:normal;
  text-wrap:wrap;
}
.heading:has(+ .cycle) p {
  color:#253253;
  font-size:1rem;
  max-width:100%;
  word-break:keep-all;
  overflow-wrap:normal;
}
.heading:has(+ .cycle) .fresh { justify-self:start;background:#fff;color:#106449; }
.cycle { box-shadow:0 10px 25px #243e7920; }
.cycle>div:first-child { background:#e1e8ff; }
.cycle~.metrics>div {
  --accent:#5934b0;
  border:1px solid #b9c7e3;
  border-top:4px solid var(--accent);
  background:linear-gradient(145deg,#fff,#f4f7ff);
  box-shadow:0 8px 25px #1b34731b;
}
.cycle~.metrics>div:nth-child(2) { --accent:#245ed3; }
.cycle~.metrics>div:nth-child(3) { --accent:#097f82; }
.cycle~.metrics>div:nth-child(4) { --accent:#b0501f; }
.cycle~.metrics>div>strong { color:var(--accent);font-size:clamp(1.65rem,2.3vw,2.3rem); }
.cycle~.metrics .bar i { background:var(--accent); }
.cycle~.dash .panel { border-color:#b9c7e3;box-shadow:0 10px 24px #23397a17; }
.cycle~.dash .radar .target { background:#cbe5ff; }
.cycle~.dash .radar .score { background:linear-gradient(145deg,#805ae0,#46208e); }
.cycle~.dash .radar .web { border-color:#9aaed6; }
@media(max-width:850px) {
  .heading:has(+ .cycle) { grid-template-columns:minmax(0,1fr);grid-template-rows:auto; }
  .heading:has(+ .cycle)::after { grid-column:1;grid-row:auto;min-height:0;aspect-ratio:16 / 9; }
}
.access-page .access-card { background:#fff; }
@keyframes innovation-aurora {
  from { transform:translate3d(-9%,-4%,0) rotate(-13deg) scale(1.04); }
  to { transform:translate3d(9%,5%,0) rotate(17deg) scale(1.15); }
}
@keyframes innovation-orbits {
  from { transform:translate3d(-6%,5%,0) rotate(-8deg); }
  to { transform:translate3d(6%,-5%,0) rotate(12deg); }
}
@media (prefers-reduced-motion:reduce) {
  .access-page::before,.heading:has(+ .cycle)::before,
  .access-page::after,.heading:has(+ .cycle)::after { animation:none; }
}
.shell,.access-page {color:#111;}
.shell>aside,.shell main>header {
  background:linear-gradient(115deg,#eef7ff,#fbf4e9);
}
.shell>main,.shell>main:has(.cycle) {
  background:radial-gradient(ellipse at 10% 0,#dceeff,transparent 58%),#f8f1e6;
}
.heading:has(+ .cycle),.access-page {background:#edf6ff;}
.heading:has(+ .cycle)::before,.access-page::before {
  background:radial-gradient(ellipse at 25% 28%,#a9d6ff,transparent 52%),
    radial-gradient(ellipse at 70% 60%,#f6dfbc,transparent 56%);
}
.shell .panel,.shell .cycle,.shell .cycle>div:first-child,.shell .cycle>button,
.shell .metrics>div,.access-page .access-card {
  background:linear-gradient(140deg,#f2f8ff,#fff8ed);
}
.shell .cycle>button:hover,.shell aside nav button.on {
  background:linear-gradient(125deg,#d9ecff,#f5e8d2);
}
.shell .cycle~.metrics>div:nth-child(even) {background:linear-gradient(145deg,#fff4e3,#eef7ff);}
.shell :is(h1,h2,h3,p,label,small,.nav-title,.metrics span,.metrics strong,.radar .label),
.shell aside nav button,.shell main>header span,.access-card :is(h1,p,label,small,footer) {
  color:#111;
}
.shell :is(h1,h2,h3),.access-card h1 {font-weight:800;}
.shell :is(p,label,small),.access-card :is(p,footer) {font-weight:500;}
.shell aside nav button,.register-card label,.register-card .text-link {font-size:15.4px;}
.shell main>header,.shell .cycle>button p b,.shell .metrics span {font-size:15.4px;}
.shell .cycle>div b,.shell .alert b,.shell .dims b {font-size:15.4px;}
.shell .cycle>button p small,.shell .cycle>button>span,.shell .panel-title small {font-size:12.1px;}
.shell .metrics>div>small,.shell .metrics>div>em,.shell .metrics>div>button,
.shell .radar .label,.shell .alert p,.shell .dims span {font-size:13.2px;}
.shell .heading h1 {font-size:2.3375rem;}
.shell .heading:has(+ .cycle) h1 {font-size:clamp(2.035rem,3.3vw,3.575rem);}
.shell .heading p,.access-card>p,.register-card input {font-size:1.1rem;}
.shell .content :is(.panel-title h2,.source h2,.question h2) {font-size:1.2375rem;}
.shell .content :is(.source p,.question p,.report-card p,.memory-grid p,.plan-card p) {font-size:.89375rem;}
.shell .content :is(.panel-title button,.panel-title select,.filters button,.scale button),
.shell main>header :is(.primary,.logout),.access-card .role-switch button {font-size:.9625rem;}
.shell .cycle~.metrics>div>strong {font-size:clamp(1.815rem,2.53vw,2.53rem);color:#111;}
.access-card h1 {font-size:2.3375rem;}
.access-card>footer {font-size:.89375rem;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child) {
  reading-flow:grid-rows;
}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(3) {order:1;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(5) {order:2;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(2) {order:3;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(4) {order:4;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(8) {order:5;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(9) {order:6;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(6) {order:7;}
.shell>aside>nav:first-of-type:has(>button:nth-child(9):last-child)>button:nth-child(7) {order:8;}
.shell .cycle {
  grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));
  gap:1px;
  background:#d5e0ef;
  border-color:#d5e0ef;
}
.shell .cycle>div:first-child {background:#eaf4ff;}
.shell .cycle>button {
  min-height:86px;
  padding:14px 10px;
  border:0;
  background:#fff;
}
.shell .cycle>button:hover,.shell .cycle>button:focus-visible {background:#eef7ff;}
.shell .cycle>button:focus-visible {outline:2px solid #375faf;outline-offset:-3px;}
.shell .cycle>div b,.shell .cycle>button p b {
  font-size:20.02px;
  line-height:1.28;
}
.shell .cycle>div small,.shell .cycle>button p small,.shell .cycle>button>span {
  font-size:15.73px;
  line-height:1.4;
  color:#111;
  letter-spacing:normal;
}
.shell .cycle>button em {font-size:11.7px;color:#435678;}
.admin-section-menu>button[hidden] {display:none;}
.admin-section-menu [data-member-menu] {display:inline-flex;flex-direction:column;gap:5px;align-items:stretch;}
.admin-section-menu [data-member-menu] .member-list-link {margin-inline-start:14px;}
.shell>aside [data-member-shortcuts] {display:grid;margin-inline-start:15px;border-inline-start:2px solid #c3d9f1;padding-inline-start:6px;}
.shell>aside [data-member-shortcuts] button:last-child {padding-inline-start:22px;}
</style>`;

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const portal = incoming.searchParams.get("portal");
    if (
      incoming.pathname === "/" && !incoming.search &&
      (request.method === "GET" || request.method === "HEAD") &&
      !request.headers.has("rsc")
    ) {
      return new Response(request.method === "HEAD" ? null : landing, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
      });
    }
    const upstream = new URL(origin);
    upstream.pathname = incoming.pathname;
    upstream.search = incoming.search;

    const headers = new Headers(request.headers);
    headers.set("host", upstream.host);
    const response = await fetch(new Request(upstream, {
      method: request.method,
      headers,
      body: request.body,
      redirect: "manual",
    }));

    const responseHeaders = new Headers(response.headers);
    const location = responseHeaders.get("location");
    if (location) {
      const destination = new URL(location, upstream);
      if (destination.origin === origin) {
        responseHeaders.set("location", incoming.origin + destination.pathname + destination.search + destination.hash);
      }
    }

    const outgoing = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
    if (
      incoming.pathname === "/" &&
      request.method === "GET" &&
      responseHeaders.get("content-type")?.includes("text/html")
    ) {
      return new HTMLRewriter().on("head", {
        element(head) {
          head.append(motionStyles, { html: true });
        },
      }).on("body", {
        element(body) {
          body.append(homeNavigation, { html: true });
          body.append(memberNavigation, { html: true });
          if (portal === "admin") body.append(adminSelection, { html: true });
        },
      }).transform(outgoing);
    }
    return outgoing;
  },
};
