/* 홈페이지를 그려 주는 파일입니다. 내용은 content.js 에서 바꾸세요. (이 파일은 고치지 않아도 됩니다) */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const S = SITE;

function head(icon, title, text) {
  return `<div class="sec-head reveal"><div class="icon">${icon}</div><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
}

// 인스타그램 게시물·릴스 주소 → 홈페이지 안에서 재생되는 주소로 바꾸기
function instaEmbed(url) {
  const m = String(url || "").match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/);
  if (!m) return "";
  const kind = m[1] === "reels" ? "reel" : m[1];
  return `https://www.instagram.com/${kind}/${m[2]}/embed/captioned/`;
}

const sections = [];
const heroPhotos = [].concat(S.hero.photo || []);

// 맨 위 큰 사진 (여러 장이면 천천히 바뀌어요)
sections.push({
  id: "top", menu: "홈",
  html: `<section class="hero" id="top">
    ${heroPhotos.map((p, i) => `<div class="hero-bg${i === 0 ? " on" : ""}" style="background-image:url('${esc(p)}')"></div>`).join("")}
    ${S.hero.character ? `<div class="hero-char-box"><img class="hero-char" src="${esc(S.hero.character)}" alt="${esc(S.name)} 캐릭터"></div>` : ""}
    <div class="wrap">
      ${S.hero.badge ? `<div class="hero-badge"><img src="${esc(S.hero.badge)}" alt="공공형 어린이집"></div>` : ""}
      <h1>${esc(S.hero.title)}</h1>
      <p>${esc(S.hero.text)}</p>
      <div class="hero-btns">
        ${S.enroll.show ? `<a class="btn btn-main" href="#enroll">${esc(S.hero.button1)} 🌿</a>` : ""}
        ${S.story.show ? `<a class="btn btn-ghost" href="#story">${esc(S.hero.button2)} ♡</a>` : ""}
      </div>
    </div>
    <a class="scroll-hint" href="#${S.day.show ? "day" : "about"}" aria-label="아래로">⌄</a>
  </section>`,
});

if (S.day.show) sections.push({
  id: "day", menu: S.day.title,
  html: `<section class="block" id="day"><div class="wrap">
    ${head("🌱", S.day.title, S.day.text)}
    <div class="day-photos reveal">${S.day.photos.map((p) => `<img src="${esc(p)}" alt="">`).join("")}</div>
    <div class="badges reveal">${S.day.badges.map((b) => `<span class="badge">${esc(b.icon)} ${esc(b.text)}</span>`).join("")}</div>
  </div></section>`,
});

if (S.about.show) sections.push({
  id: "about", menu: S.about.title,
  html: `<section class="block" id="about"><div class="wrap">
    ${head("🏡", S.about.title)}
    <div class="about">
      <div class="about-photo reveal"><img class="arch" src="${esc(S.about.photo)}" alt=""></div>
      <div class="reveal">
        <h3>${esc(S.about.headline)}</h3>
        <p class="greet">${esc(S.about.greeting)}</p>
        <div class="sign-box">${S.about.director ? `<img class="about-director" src="${esc(S.about.director)}" alt="원장님">` : ""}<p class="sign">— ${esc(S.about.sign)}</p></div>
        <div class="highlights">${S.about.highlights.map((h) => `<div class="hl"><b>${esc(h.big)}</b><span>${esc(h.small)}</span></div>`).join("")}</div>
        ${S.about.moreLink ? `<div class="more"><a class="btn btn-main" href="${esc(S.about.moreLink)}" target="_blank" rel="noopener">${esc(S.about.moreText)} →</a></div>` : ""}
      </div>
    </div>
  </div></section>`,
});

const C = S.character;
if (C && C.show) sections.push({
  id: "character", menu: C.name,
  html: `<section class="block" id="character"><div class="wrap">
    ${head("💚", C.title)}
    <div class="chara">
      <div class="chara-photo reveal"><img src="${esc(C.photo)}" alt="${esc(C.name)}"></div>
      <div class="reveal">
        <div class="chara-name">${esc(C.name)}</div>
        <p class="chara-intro">${esc(C.intro)}</p>
        <div class="chara-points">${(C.points || []).map((p) => `<div class="cp">
          <span class="cp-icon">${esc(p.icon)}</span><div><b>${esc(p.name)}</b><p>${esc(p.text)}</p></div>
        </div>`).join("")}</div>
      </div>
    </div>
  </div></section>`,
});

if (S.edu.show) sections.push({
  id: "edu", menu: S.edu.title,
  html: `<section class="block" id="edu"><div class="wrap">
    ${head("🌳", S.edu.title)}
    <p class="quote reveal">${esc(S.edu.quote)}</p>
    <p class="edu-text reveal">${esc(S.edu.text)}</p>
    <div class="programs">${S.edu.programs.map((p) => `<div class="prog reveal">
      <div class="prog-img${Array.isArray(p.photo) && p.photo.length > 1 ? " slides" : ""}">${
        Array.isArray(p.photo) && p.photo.length
          ? p.photo.map((src, i) => `<img src="${esc(src)}" alt="${esc(p.name)}"${i === 0 ? ' class="on"' : ""}>`).join("")
          : p.photo ? `<img src="${esc(p.photo)}" alt="">` : esc(p.icon)
      }</div>
      <div class="prog-body"><h4>${esc(p.icon)} ${esc(p.name)}</h4><p>${esc(p.text)}</p></div>
    </div>`).join("")}</div>
  </div></section>`,
});

if (S.routine.show) sections.push({
  id: "routine", menu: "하루 일과",
  html: `<section class="block" id="routine"><div class="wrap">
    ${head("⏰", S.routine.title)}
    <div class="routine">${S.routine.items.map((r) => `<div class="r-item reveal">
      <div class="r-time">${esc(r.time)}</div><div class="r-dot"></div>
      <div class="r-body"><b>${esc(r.name)}</b><p>${esc(r.text)}</p></div>
    </div>`).join("")}</div>
  </div></section>`,
});

// 새 사진 몇 장만 먼저 보여 주고, 지난 사진은 "더 보기" 안에 넣어요
const storyCount = S.story.showCount || 3;
if (S.story.show) sections.push({
  id: "story", menu: S.story.title,
  html: `<section class="block" id="story"><div class="wrap">
    ${S.story.groups.map((g) => `<div class="story-group">
    ${head(g.icon, g.title)}
    <div class="stories">${g.items.map((it, i) => {
      const embed = instaEmbed(it.video);
      const media = it.photo
        ? `<img src="${esc(it.photo)}" alt="${esc(it.text)}"${i >= storyCount ? ' loading="lazy"' : ""}>`
        : `<div class="story-blank">${esc(it.icon || "🎬")}</div>`;
      return `<div class="story reveal${embed ? " has-video" : ""}" data-src="${esc(it.photo)}" data-text="${esc(it.text)}" data-embed="${esc(embed)}"${i >= storyCount ? " hidden" : ""}>
        <div class="story-media">${media}${embed ? `<span class="play" aria-hidden="true">▶</span>` : ""}</div>
        <p>${embed ? `<span class="v-tag">영상</span>` : ""}${esc(it.text)}</p></div>`;
    }).join("")}</div>
    ${g.items.length > storyCount ? `<div class="story-more"><button class="btn" type="button" aria-expanded="false">${esc(S.story.moreText || "더 보기")} ▾</button></div>` : ""}
    </div>`).join("")}
  </div></section>`,
});

if (S.enroll.show) sections.push({
  id: "enroll", menu: S.enroll.title,
  html: `<section class="block" id="enroll"><div class="wrap">
    ${head("🎒", S.enroll.title)}
    <div class="enroll">
      <div class="e-card reveal"><h4>보육 시간</h4>
        <div class="hours">${S.enroll.hours.map((h) => `<div><span>${esc(h.name)}</span><b>${esc(h.time)}</b></div>`).join("")}</div>
      </div>
      <div class="e-card reveal"><h4>입소 절차</h4>
        <div class="steps">${S.enroll.steps.map((s) => `<span class="step">${esc(s)}</span>`).join('<span class="arrow">→</span>')}</div>
        <p class="e-note">${esc(S.enroll.note)}</p>
        <div class="call">
          ${S.phone ? `<a class="btn btn-main" href="tel:${esc(S.phone.replace(/[^0-9]/g, ""))}">📞 ${esc(S.phone)}</a>` : ""}
          ${S.links.waitlist ? `<a class="btn btn-ghost" style="border:1px solid var(--line)" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">입소대기 신청</a>` : ""}
        </div>
      </div>
    </div>
  </div></section>`,
});

if (S.location.show) {
  const q = encodeURIComponent(S.address);
  sections.push({
    id: "location", menu: S.location.title,
    html: `<section class="block" id="location"><div class="wrap">
      ${head("📍", S.location.title)}
      <div class="loc">
        ${S.location.showMap ? `<div class="map reveal"><iframe loading="lazy" src="https://maps.google.com/maps?q=${q}&z=16&output=embed" title="지도"></iframe></div>` : ""}
        <div class="loc-info reveal">
          <div class="loc-row"><small>주소</small><b>${esc(S.address)}</b></div>
          <div class="loc-row"><small>전화</small><b>${esc(S.phone)}</b></div>
          <div class="map-links">
            <a href="https://map.kakao.com/?q=${q}" target="_blank" rel="noopener">카카오맵으로 보기</a>
            <a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버지도로 보기</a>
          </div>
        </div>
      </div>
    </div></section>`,
  });
}

/* ---------- 화면에 그리기 ---------- */
document.getElementById("main").innerHTML = sections.map((s) => s.html).join("");
document.getElementById("navList").innerHTML = sections.map((s) => `<li><a href="#${s.id}">${esc(s.menu)}</a></li>`).join("");

document.title = S.name;
document.querySelector('meta[name="description"]').content = S.description;
document.querySelector('meta[property="og:title"]').content = S.name;
document.querySelector('meta[property="og:description"]').content = S.description;
document.getElementById("brandName").textContent = S.name;
const brandSub = document.getElementById("brandSub");
if (S.subBadge) brandSub.innerHTML = `<img src="${esc(S.subBadge)}" alt="공공형 어린이집">`;
else brandSub.textContent = S.subName;
if (!S.subBadge && !S.subName) brandSub.remove();
if (S.logo) document.getElementById("brandLogo").innerHTML = `<img src="${esc(S.logo)}" alt="">`;

document.getElementById("footName").textContent = S.name;
document.getElementById("footInfo").innerHTML = `${esc(S.address)}<br>☎ ${esc(S.phone)}`;
document.getElementById("footCopy").textContent = `© ${new Date().getFullYear()} ${S.name}`;
const linkNames = { blog: "블로그", instagram: "인스타그램", cafe: "카페·밴드", waitlist: "입소대기 신청" };
document.getElementById("footLinks").innerHTML = Object.entries(S.links)
  .filter(([, u]) => u)
  .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${linkNames[k] || k}</a>`)
  .join("");

/* ---------- 움직임 ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("solid", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => {
  nav.classList.toggle("open");
  header.classList.add("solid");
});
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- 뜨라니 말풍선 ----------
   마우스(휴대폰은 화면 가운데)가 있는 칸의 이름을 말풍선으로 알려 줘요. 예) 홈, 우리의 하루, 어린이집 소개 */
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const placeName = Object.fromEntries(sections.map((s) => [s.id, s.id === "top" ? "홈" : s.menu]));
function nameAt(px, py) {
  const el = document.elementFromPoint(px, py);
  if (!el) return "";
  const link = el.closest("nav a");
  if (link) return link.textContent.trim();
  if (el.closest(".brand")) return "홈";
  const sec = el.closest("section[id]");
  return sec ? placeName[sec.id] || "" : "";
}
const bubbles = [];
function addBubble(parent, text) {
  const b = document.createElement("div");
  b.className = "talk";
  b.setAttribute("aria-hidden", "true");
  parent.appendChild(b);
  bubbles.push(b);
  if (text) say(b, text);
  return b;
}
function say(b, text) {
  if (!text || b.dataset.t === text) return;
  b.dataset.t = text;
  b.textContent = text;
  b.classList.remove("pop");
  void b.offsetWidth;                                   // 글자가 바뀔 때마다 톡 튀어나오게
  b.classList.add("pop");
}
let lastPointer = null, sayQueued = false;
const sayAll = () => {
  sayQueued = false;
  let text = "";
  if (lastPointer) text = nameAt(lastPointer.x, lastPointer.y);
  else text = nameAt(window.innerWidth / 2, window.innerHeight / 2);
  bubbles.forEach((b) => say(b, text));
};
const queueSay = () => { if (!sayQueued) { sayQueued = true; requestAnimationFrame(sayAll); } };
if (finePointer) window.addEventListener("pointermove", (e) => { lastPointer = { x: e.clientX, y: e.clientY }; queueSay(); }, { passive: true });
window.addEventListener("scroll", queueSay, { passive: true });

/* 캐릭터가 마우스를 따라다녀요 (마우스가 있는 컴퓨터에서만, 맨 위 큰 사진 안에서) */
const charBox = document.querySelector(".hero-char-box");
const heroEl = document.querySelector(".hero");
// 맨 위 큰 사진의 뜨라니는 뜨란키즈 자랑을 4초마다 하나씩 들려줘요
const heroTalk = [].concat(S.hero.characterTalk || []).filter(Boolean);
if (charBox && heroTalk.length) {
  const b = document.createElement("div");
  b.className = "talk talk-hero";
  b.setAttribute("aria-hidden", "true");
  charBox.appendChild(b);
  let n = 0;
  setTimeout(() => {
    say(b, heroTalk[0]);
    if (heroTalk.length > 1) setInterval(() => { n = (n + 1) % heroTalk.length; say(b, heroTalk[n]); }, 4000);
  }, 1200);                                             // 뜨라니가 나타난 뒤에 말하기 시작
} else if (charBox) addBubble(charBox, "홈");
if (charBox && heroEl && matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let tx = 0, ty = 0, x = 0, y = 0, tilt = 0, following = false, running = false;
  const step = () => {
    const px = x;
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    tilt += (Math.max(-12, Math.min(12, (x - px) * 0.6)) - tilt) * 0.15;
    charBox.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
    if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 || Math.abs(tilt) > 0.05) requestAnimationFrame(step);
    else running = false;
  };
  const go = () => { if (!running) { running = true; requestAnimationFrame(step); } };
  heroEl.addEventListener("pointermove", (e) => {
    // 캐릭터가 지금 놓인 자리(움직이기 전 자리) 기준으로 계산
    const r = charBox.getBoundingClientRect();
    const homeX = r.left - x, homeY = r.top - y;
    const h = heroEl.getBoundingClientRect();
    // 마우스 오른쪽 아래에 캐릭터가 서도록 (돋보기 쪽이 마우스를 향해요)
    let nx = e.clientX + 20, ny = e.clientY - r.height * 0.35;
    nx = Math.max(h.left, Math.min(h.right - r.width, nx));
    ny = Math.max(h.top + 70, Math.min(h.bottom - r.height, ny));
    tx = nx - homeX; ty = ny - homeY;
    following = true; go();
  });
  heroEl.addEventListener("pointerleave", () => { if (following) { tx = 0; ty = 0; following = false; go(); } });
}

/* 교육 이야기: 사진이 여러 장이면 3.5초마다 바뀌어요 */
document.querySelectorAll(".prog-img.slides").forEach((box) => {
  const imgs = box.querySelectorAll("img");
  let i = 0;
  setInterval(() => {
    imgs[i].classList.remove("on");
    i = (i + 1) % imgs.length;
    imgs[i].classList.add("on");
  }, 3500);
});

/* 맨 위 큰 사진: 여러 장이면 6초마다 바뀌어요 */
const heroBgs = document.querySelectorAll(".hero-bg");
if (heroBgs.length > 1) {
  let h = 0;
  setInterval(() => {
    heroBgs[h].classList.remove("on");
    h = (h + 1) % heroBgs.length;
    heroBgs[h].classList.add("on");
  }, 6000);
}

/* 오늘의 풍경 — 더 보기 / 접기 */
document.querySelectorAll(".story-more button").forEach((btn) => btn.addEventListener("click", () => {
  const group = btn.closest(".story-group");
  const open = btn.getAttribute("aria-expanded") !== "true";
  group.querySelectorAll(".story").forEach((el, i) => { if (i >= storyCount) el.hidden = !open; });
  btn.setAttribute("aria-expanded", String(open));
  btn.textContent = open ? "접기 ▴" : `${S.story.moreText || "더 보기"} ▾`;
  if (!open) group.scrollIntoView({ block: "start" });   // 접으면 그 반 제목으로 돌아가요
}));

/* 사진·영상 크게 보기 */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbFrame = document.createElement("iframe");   // 인스타그램 영상이 재생되는 창
lbFrame.className = "lb-video";
lbFrame.title = "인스타그램 영상";
lbFrame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; clipboard-write");
lbFrame.setAttribute("allowfullscreen", "");
lb.insertBefore(lbFrame, lbImg);
const lbClose = document.createElement("button");
lbClose.className = "lb-close"; lbClose.type = "button"; lbClose.setAttribute("aria-label", "닫기"); lbClose.textContent = "✕";
lb.appendChild(lbClose);

function closeLightbox() {
  lb.classList.remove("open", "video");
  lbFrame.removeAttribute("src");                    // 닫으면 영상도 멈춰요
}
document.querySelectorAll(".story").forEach((el) => el.addEventListener("click", () => {
  const embed = el.dataset.embed;
  lb.classList.toggle("video", !!embed);
  if (embed) { lbFrame.src = embed; lbImg.removeAttribute("src"); }
  else { lbImg.src = el.dataset.src; }
  lb.querySelector("p").textContent = el.dataset.text;
  lb.classList.add("open");
}));
lb.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* ---------- 화면을 돌아다니는 캐릭터 (뜨라니) ----------
   맨 위 큰 사진에는 큰 캐릭터가 있으니, 아래로 내려가면 작은 뜨라니가 나타나 혼자 돌아다녀요.
   '움직임 줄이기' 설정을 켠 분께는 나오지 않아요. 클릭은 뜨라니를 통과해서 그대로 돼요. */
const M = S.mascot;
if (M && M.show && M.photo && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const buddy = document.createElement("div");
  buddy.className = "mascot";
  buddy.setAttribute("aria-hidden", "true");
  const small = window.innerWidth < 600;
  const size = small ? Math.round((M.size || 86) * 0.72) : (M.size || 86);
  buddy.style.setProperty("--mascot-size", `${size}px`);
  buddy.innerHTML = `<img src="${esc(M.photo)}" alt="">`;
  document.body.appendChild(buddy);
  addBubble(buddy);
  queueSay();
  // 마우스가 있는 컴퓨터: 마우스를 따라다녀요. 마우스를 3초 동안 안 움직이면 다시 혼자 돌아다녀요
  let followUntil = 0;
  if (finePointer) window.addEventListener("pointermove", () => { followUntil = performance.now() + 3000; }, { passive: true });

  const rand = (a, b) => a + Math.random() * (b - a);
  // 돌아다닐 수 있는 곳: 휴대폰은 글을 가리지 않게 화면 아래쪽 띠, 컴퓨터는 화면 전체
  const area = () => {
    const w = window.innerWidth, h = window.innerHeight, img = buddy.offsetHeight || size;
    const minY = small ? h - img - 90 : 90;
    return { minX: 10, maxX: w - size - 10, minY: Math.max(10, minY), maxY: h - img - 10 };
  };
  const a0 = area();
  let x = rand(a0.minX, a0.maxX), y = a0.maxY, tx = x, ty = y, restUntil = 0;
  const pickTarget = () => {
    const a = area();
    tx = Math.min(a.maxX, Math.max(a.minX, x + rand(-300, 300)));
    ty = Math.min(a.maxY, Math.max(a.minY, y + rand(-200, 200)));
  };
  window.addEventListener("resize", () => { const a = area(); x = Math.min(x, a.maxX); y = Math.min(Math.max(y, a.minY), a.maxY); pickTarget(); });

  // 맨 위 큰 사진이 보이는 동안에는 숨어 있어요
  const heroSec = document.querySelector(".hero");
  if (heroSec) new IntersectionObserver(([en]) => buddy.classList.toggle("show", !en.isIntersecting), { threshold: 0.15 }).observe(heroSec);
  else buddy.classList.add("show");

  (function tick(t) {
    let moving = false;
    if (lastPointer && t < followUntil) {               // 마우스 오른쪽 아래로 졸졸 따라가요
      const a = area();
      tx = Math.min(a.maxX, Math.max(a.minX, lastPointer.x + 16));
      ty = Math.min(a.maxY, Math.max(10, lastPointer.y + 12));
      const fx = (tx - x) * 0.12, fy = (ty - y) * 0.12;
      x += fx; y += fy;
      moving = Math.hypot(fx, fy) > 0.4;
      restUntil = 0;
      const tilt = moving ? Math.sin(t / 140) * 5 : 0;
      const hop = moving ? Math.abs(Math.sin(t / 110)) * -7 : Math.sin(t / 500) * -2;
      buddy.style.transform = `translate(${x}px, ${y + hop}px) rotate(${tilt}deg)`;
      requestAnimationFrame(tick);
      return;
    }
    const dx = tx - x, dy = ty - y, dist = Math.hypot(dx, dy);
    if (dist < 2) {                                     // 도착하면 잠깐 쉬었다가 다시 출발
      if (!restUntil) restUntil = t + rand(1200, 3500);
      else if (t > restUntil) { restUntil = 0; pickTarget(); }
    } else {
      const speed = Math.min(dist, 1.6);                // 걷는 속도 (숫자가 클수록 빨라요)
      x += (dx / dist) * speed; y += (dy / dist) * speed;
      moving = true;
    }
    const tilt = moving ? Math.sin(t / 140) * 5 : 0;    // 걸을 때 좌우로 뒤뚱
    const hop = moving ? Math.abs(Math.sin(t / 110)) * -7 : Math.sin(t / 500) * -2;
    buddy.style.transform = `translate(${x}px, ${y + hop}px) rotate(${tilt}deg)`;
    requestAnimationFrame(tick);
  })(0);
}
