export const landing = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>혁신경영 성숙도 진단 | 이노베이션 인사이트</title>
<meta name="description" content="ISO 56000 시리즈를 바탕으로 조직의 혁신역량을 진단하고 개선 과제를 찾으세요.">
<style>
*{box-sizing:border-box}body{margin:0;color:#15132e;font-family:"Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;background:#f6f4ff}
.hero{position:relative;isolation:isolate;min-height:100svh;display:grid;grid-template-rows:auto 1fr;overflow:hidden;padding:clamp(22px,5vw,84px);padding-top:clamp(20px,3vw,44px)}
.hero::before,.hero::after{content:"";position:absolute;inset:-30%;z-index:-1;pointer-events:none}
.hero::before{background:radial-gradient(ellipse at 29% 35%,#83eaff,transparent 35%),radial-gradient(ellipse at 72% 60%,#b69aff,transparent 39%),radial-gradient(ellipse at 37% 76%,#f9aee9,transparent 35%);animation:aurora 9s ease-in-out infinite alternate}
.hero::after{background:repeating-radial-gradient(ellipse at 66% 53%,transparent 0 29px,#6445cf30 30px 31px,transparent 32px 47px);animation:orbit 12s ease-in-out infinite alternate}
@keyframes aurora{from{transform:translate3d(-9%,4%,0) rotate(-17deg)}to{transform:translate3d(10%,-6%,0) rotate(19deg) scale(1.16)}}
@keyframes orbit{from{transform:translate3d(5%,-4%,0) rotate(12deg)}to{transform:translate3d(-6%,4%,0) rotate(-12deg)}}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:800}
button,a{font:inherit}button{cursor:pointer}
.motion{border:1px solid #6559a7;background:#fff;color:#29224d;padding:9px 13px;border-radius:99px;font-size:.875rem}
.hero[data-paused]::before,.hero[data-paused]::after{animation-play-state:paused}
.layout{width:100%;margin:auto 0;display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.55fr);align-items:center;gap:clamp(22px,4vw,72px);padding-block:42px}
@media(min-width:781px){.hero{padding-inline-start:clamp(24px,3vw,54px)}}
.eyebrow{color:#4b3198;font-weight:800;font-size:.875rem;letter-spacing:.04em}
h1{font-size:clamp(2.55rem,5.6vw,6.2rem);line-height:1.08;letter-spacing:-.075em;margin:.25em 0}
p{max-width:35ch;line-height:1.7;font-size:clamp(1rem,1.5vw,1.25rem)}
header{flex-wrap:wrap}
nav{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-inline-start:auto}
@media(max-width:540px){nav{flex-basis:100%}header nav a{padding-inline:12px}}
nav a{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:12px 22px;border:1px solid #473399;border-radius:12px;color:#271b5b;background:white;text-decoration:none;font-weight:800}
nav a:first-child{color:white;background:#352184}
a:focus-visible,button:focus-visible{outline:3px solid #322474;outline-offset:4px}
figure{margin:0;padding:8px;border:1px solid #fff;border-radius:26px;background:#ffffff77;box-shadow:0 26px 70px #35217940}
img{width:100%;height:auto;display:block;aspect-ratio:16 / 9;object-fit:contain;border-radius:19px}
@media(max-width:780px){.layout{grid-template-columns:1fr;padding-block:34px}.hero{padding-inline:20px}}
@media(prefers-reduced-motion:reduce){.hero::before,.hero::after{animation:none}.motion{display:none}}
body{color:#111;background:#f8f1e6}
.hero::before{background:radial-gradient(ellipse at 29% 35%,#aad8ff,transparent 46%),radial-gradient(ellipse at 72% 60%,#f5ddb6,transparent 49%),radial-gradient(ellipse at 37% 76%,#dbeeff,transparent 48%)}
.hero::after{opacity:.55}
.eyebrow{color:#111;font-size:1.25125rem}
header,nav a{font-size:1.1rem}
.site-name{font-size:2.2rem;line-height:1.2;word-break:keep-all}
.motion{color:#111;font-size:.9625rem}
h1{font-size:clamp(1.37445rem,3.0184vw,3.3418rem);font-weight:800}
p{font-size:clamp(1.1rem,1.65vw,1.375rem);font-weight:500;word-break:keep-all;overflow-wrap:normal}
figure{background:linear-gradient(145deg,#eef8ff,#fff3dd)}
nav a{color:#111;background:#fff6e8}
nav a:first-child{color:#111;background:#dceeff;border-color:#6486a7}
</style></head>
<body><main class="hero">
<header><span class="site-name">이노베이션 성숙도 수준(Innovation maturity level)</span><button class="motion" type="button" aria-pressed="false" hidden>배경 움직임 멈추기</button>
<nav aria-label="로그인 유형"><a href="/?portal=participant">참가자 로그인</a><a href="/?portal=admin">관리자 로그인</a></nav></header>
<div class="layout"><div>
<div class="eyebrow">ISO 56000 시리즈 기반</div>
<h1>혁신경영<br>성숙도 진단</h1>
<p>조직의 혁신역량이 지금 어느 단계인지 살펴보고, 다음 개선 과제를 찾으세요.</p>
</div><figure><img src="/innovation-team.png" alt="회의실에서 혁신 과제를 함께 논의하는 네 명의 동료" width="1672" height="941" fetchpriority="high"></figure></div>
</main><script>
if(location.hash) history.replaceState(null, '', location.pathname + location.search);
const button=document.querySelector('.motion');
button.hidden=false;
button.onclick=()=>{
  const paused=document.querySelector('.hero').toggleAttribute('data-paused');
  button.setAttribute('aria-pressed',String(paused));
  button.textContent=paused?'배경 움직임 재생':'배경 움직임 멈추기';
};
</script></body></html>`;

export const adminSelection = `<script>
(() => {
  let attempts = 0;
  const timer = setInterval(() => {
    const admin = [...document.querySelectorAll('.role-switch button')]
      .find(button => button.textContent.trim() === '관리자 로그인');
    if (++attempts >= 40 || admin?.classList.contains('on')) clearInterval(timer);
    else if (admin) admin.click();
  }, 100);
  document.addEventListener('pointerdown', () => clearInterval(timer), { once:true });
  document.addEventListener('keydown', () => clearInterval(timer), { once:true });
})();
</script>`;
