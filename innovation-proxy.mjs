import { adminSelection, landing } from "./landing.mjs";

const origin = "https://innovation-maturity-insight.tomasldp.chatgpt.site";
const motionStyles = `<style id="innovation-motion">
.access-page,.heading:has(+ .cycle) {
  position:relative;
  isolation:isolate;
  overflow:hidden;
  background:#f5f3ff;
}
.heading:has(+ .cycle) {
  padding:clamp(18px,3vw,38px);
  border:1px solid #dfdafa;
  border-radius:20px;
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
.heading:has(+ .cycle)::before { opacity:.65; }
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
          if (portal === "admin") body.append(adminSelection, { html: true });
        },
      }).transform(outgoing);
    }
    return outgoing;
  },
};
