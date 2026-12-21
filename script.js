// THE BLOODLINE E-SPORTS | 

const LOGO = "logo.jpeg";
const HERO_BG = "bg.jpg";
const TROPHY = "trophy.jpeg";
const STATS = ["00", "00", "00", "00"];

const ROSTER = [
  { role: "MANAGING DIRECTOR & FOUNDER", name: "ABDULLAH AL KOWSER ASHIK", ign: "TBL JIN-WOO", uid: "2203444308", game: "FREE FIRE/MLBB", num: "01310122394", addr: "BAMONDANGA, GAIBANDHA, BANGLADESH.", photo: "md.jpeg" },
  { role: "Manager", name: "MD MILON MIA", ign: "TBL KING", uid: "4627252837", game: "FREE FIRE", num: "01796025280", addr: "BAMONDANGA, GAIBANDHA, BANGLADESH.", photo: "foundr.jpeg" },
  { role: "Main Rusher", name: "ABDULLAH AL MAHMUD KAJOL", ign: "TBL ASHBORN", uid: "897002322", game: "FREE FIRE / MLBB", num: "01302136033", addr: "BAMONDANGA, GAIBANDHA, BANGLADESH.", photo: "main.jpeg" },
  { role: "Primary Rusher", name: "BALAYET HOSSEN BAPPI", ign: "TBL DEMON", uid: "6962926744", game: "FREE FIRE", num: "01340666869", addr: "PIRGACHA, RANGPUR, BANGLADESH.", photo: "1st.jpeg" },
  { role: "2nd Rusher", name: "MD ASHIQUR ISLAM", ign: "TBL LEGEND", uid: "7433950985", game: "FREE FIRE", num: "01848168467", addr: "BAMONDANGA, GAIBANDHA, BANGLADESH.", photo: "2nd.jpeg" },
  { role: "Sniper", name: "MD RIFAT ISLAM", ign: "TBL FLASH", uid: "8220526764", game: "FREE FIRE", num: "01619718350", addr: "PIRGACHA, RANGPUR, BANGLADESH", photo: "sniper.jpeg" },
  { role: "Supporter", name: "MD MILON MIA", ign: "TBL KING", uid: "4627252837", game: "FREE FIRE", num: "01796025280", addr: "BAMONDANGA, GAIBANDHA, BANGLADESH.", photo: "foundr.jpeg" },
  { role: "Bomber", name: "MD JOBAYER", ign: "JOBAYER", uid: "2182367295", game: "FREE FIRE", num: "01328724199", addr: "PIRGACHA, RANGPUR, BANGLADESH.", photo: "bomber.jpeg" },
];

const TOURNAMENTS = [
  { title: "Shadow Clash Championship", status: "Upcoming", info: "Date: TBA | Mode: Squad | Slot: Updating Soon...", img: "tour.jpg" },
  { title: "Bloodline Scrims Series", status: "Upcoming", info: "Date: TBA | Mode: Squad | Prize: TBA", img: "tour.jpg" },
];

const GALLERY = [
  { url: "team.jpeg", cap: "Moment #01" },
  { url: "team.jpeg", cap: "Moment #02" },
];

const NEWS = [
  { tag: "Latest", title: "Roster Announcement", body: "Bloodline squad ready for upcoming qualifiers.", img: "news.jpg" },
];

// Video link URL & thumbnail img src slots (nijer link bosao)
const MEDIA = [
  { type: "YouTube", title: "Squad Highlights #01", url: "https://youtube.com/@thebloodlinee-sports?si=R16edtSFymhSv7lr", img: "yt.jpg" },
  { type: "Facebook", title: "Scrim Reel #01", url: "https://www.facebook.com/share/1PvY6J73TC/", img: "fb.jpg" },
];

const FIELDS = ["Main name", "In-game name", "UID", "Game", "Role", "Number", "Address"];
const S = {
  logo: LOGO,
  heroBg: HERO_BG,
  trophy: TROPHY,
  stats: STATS,
  members: ROSTER,
  tour: TOURNAMENTS,
  news: NEWS,
  media: MEDIA,
  gal: GALLERY.filter((g) => g.url),
};

let mf = "All";

const $ = (id) => document.getElementById(id);
function h(t, c, x) {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (x != null) e.textContent = x;
  return e;
}
function syncBodyScroll() {
  document.body.classList.toggle("modal-open", !!document.querySelector(".md.open"));
}
function openM(i) { const el = $(i); if (el) { el.classList.add("open"); syncBodyScroll(); } }
function closeM(i) { const el = $(i); if (el) { el.classList.remove("open"); syncBodyScroll(); } }

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".md.open").forEach((m) => m.classList.remove("open"));
    syncBodyScroll();
  }
});
document.querySelectorAll(".md").forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m) { m.classList.remove("open"); syncBodyScroll(); }
  });
});

function safe(u) {
  return /^https:\/\//.test((u || "").trim()) ? u.trim() : "#";
}
function makeImg(src, alt, cls, fallbackText) {
  const img = h("img", cls || "");
  img.src = src;
  img.alt = alt || "";
  img.loading = "lazy";
  img.onerror = () => {
    const ph = h("div", cls || "ph", fallbackText || "BL");
    img.replaceWith(ph);
  };
  return img;
}
function imgOrPh(src, alt, txt) {
  return src ? makeImg(src, alt, "ph", txt) : h("div", "ph", txt);
}

// Background smoke & sparks
const smEl = $("sm");
if (smEl) {
  for (let k = 0; k < 9; k++) {
    const i = document.createElement("i"), s = 30 + Math.random() * 30;
    i.style.cssText = `left:${Math.random() * 100 - 10}vw;width:${s}vmax;height:${s}vmax;animation-duration:${14 + Math.random() * 14}s;animation-delay:-${Math.random() * 20}s;--dx:${(Math.random() - 0.5) * 30}vw`;
    smEl.appendChild(i);
  }
  for (let k = 0; k < 130; k++) {
    const p = document.createElement("i");
    p.className = "sp";
    const s = 3 + Math.random() * 5;
    p.style.cssText = `left:${Math.random() * 100}vw;width:${s}px;height:${s}px;animation-duration:${6 + Math.random() * 9}s;animation-delay:-${Math.random() * 12}s;--dx:${(Math.random() - 0.5) * 18}vw`;
    smEl.appendChild(p);
  }
}

// Lightning & intro
const NS = "http://www.w3.org/2000/svg";
function bolt() {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const s = $("bolt");
  if (!s) return;
  const W = innerWidth, H = innerHeight;
  s.setAttribute("viewBox", `0 0 ${W} ${H}`);
  s.textContent = "";
  for (let k = 0; k < 2; k++) {
    let x = Math.random() * W, y = 0, d = `M${x} 0`;
    while (y < H) { y += 30 + Math.random() * 60; x += (Math.random() - 0.5) * 90; d += ` L${x} ${y}`; }
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    p.setAttribute("stroke-width", k ? 2 : 4);
    s.appendChild(p);
    p.classList.add("on");
  }
  const f = $("flash");
  if (f) { f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }
}
setInterval(() => { if (!matchMedia("(prefers-reduced-motion:reduce)").matches) bolt(); }, 3000);
function endIntro() {
  document.body.classList.add("done");
  const intro = $("intro");
  if (intro) intro.classList.add("out");
}
[300, 1500, 2800, 4000].forEach((t) => setTimeout(bolt, t));
const NAME = "The Bloodline E-Sports";
function typeIt() {
  const t = $("typ");
  if (!t) return;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) { t.textContent = NAME; return; }
  let n = 0;
  const iv = setInterval(() => { t.textContent = NAME.slice(0, ++n); if (n >= NAME.length) clearInterval(iv); }, 85);
}
setTimeout(typeIt, 1000);
setTimeout(endIntro, 5200);

// Scroll reveal
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.08 },
);
document.querySelectorAll(".rv").forEach((e) => io.observe(e));

// Render sections
function setLogo() {
  document.querySelectorAll("[data-logo]").forEach((l) => {
    const src = S.logo || "logo.jpeg";
    l.textContent = "";
    l.appendChild(makeImg(src, "The Bloodline E-Sports logo", "", "BL"));
  });
  const bg = document.querySelector(".home-bg");
  if (bg && S.heroBg) {
    bg.src = S.heroBg;
    bg.classList.add("on");
    bg.onerror = () => bg.classList.remove("on");
  }
}
function list(id, arr, fn, msg) {
  const g = $(id);
  if (!g) return;
  g.textContent = "";
  if (!arr.length) {
    const p = h("p", "empty", msg);
    p.style.gridColumn = "1/-1";
    g.appendChild(p);
    return;
  }
  arr.forEach((x) => g.appendChild(fn(x)));
}
function rRoster() {
  const g = $("rost");
  if (!g) return;
  g.textContent = "";
  S.members.forEach((m) => {
    const b = h("div", "c2"), cb = h("div", "cb"), p = h("div", "pic");
    if (m.photo) p.appendChild(makeImg(m.photo, m.name || m.role, "", (m.role || "?")[0]));
    else p.textContent = (m.role || "?")[0];
    cb.append(p, h("span", "tag", m.role), h("h3", "", m.name || "Add name"));
    const bt = h("button", "btn s w", "Profile");
    bt.type = "button";
    bt.onclick = () => profile(m);
    cb.appendChild(bt);
    b.appendChild(cb);
    g.appendChild(b);
  });
}
function profile(m) {
  const b = $("pb");
  b.textContent = "";
  const p = h("div", "pic");
  if (m.photo) p.appendChild(makeImg(m.photo, m.name || m.role, "", (m.role || "?")[0]));
  else p.textContent = (m.role || "?")[0];
  b.appendChild(p);
  [m.name, m.ign, m.uid, m.game, m.role, m.num, m.addr].forEach((v, i) => {
    if (i === 5 && !v) return;
    const r = h("div", "row");
    r.append(h("span", "", FIELDS[i]), h("span", "", v || "Not added"));
    b.appendChild(r);
  });
  openM("pm");
}
function rAch() {
  const t = $("trophy");
  t.textContent = "";
  if (S.trophy) t.appendChild(makeImg(S.trophy, "Trophy", "", "Trophy photo"));
  else t.textContent = "Trophy photo";
  const s = $("stats");
  s.textContent = "";
  ["Tournaments Won", "Total Booyahs", "Matches Played", "MVP Awards"].forEach((l, i) => {
    const d = h("div", "st");
    d.append(h("b", "", S.stats[i] || "00"), h("span", "", l));
    s.appendChild(d);
  });
}
function rTour() {
  list("tourL", S.tour, (t) => {
    const b = h("div", "c2"), cb = h("div", "cb");
    b.appendChild(imgOrPh(t.img, t.title, "BL"));
    cb.append(h("span", "tag", t.status || "Upcoming"), h("h3", "", t.title), h("p", "", t.info));
    b.appendChild(cb);
    return b;
  }, "No tournaments yet.");
}
function rNews() {
  list("newsL", S.news, (n) => {
    const b = h("div", "c2"), cb = h("div", "cb");
    b.appendChild(imgOrPh(n.img, n.title, "BL"));
    cb.append(h("span", "tag", n.tag || "Latest"), h("h3", "", n.title), h("p", "", n.body));
    b.appendChild(cb);
    return b;
  }, "No news yet.");
}
function rGal() {
  list("galL", S.gal, (g) => {
    const b = h("div", "c2");
    b.append(makeImg(g.url, g.cap || "Team photo", "", "BL"), h("div", "cap", g.cap || ""));
    return b;
  }, "No photos yet.");
}
function rMedia() {
  const t = $("tabs");
  t.textContent = "";
  ["All", "YouTube", "Facebook"].forEach((n) => {
    const b = h("button", "btn s" + (mf === n ? " on" : ""), n);
    b.type = "button";
    b.onclick = () => { mf = n; rMedia(); };
    t.appendChild(b);
  });
  list("mediaL", S.media.filter((m) => mf === "All" || m.type === mf), (m) => {
    const b = h("div", "c2"), cb = h("div", "cb");
    b.appendChild(imgOrPh(m.img, m.title, m.type === "YouTube" ? "YT" : "FB"));
    cb.append(h("span", "tag", m.type), h("h3", "", m.title));
    const a = h("a", "btn s", "Watch");
    a.href = safe(m.url);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    cb.appendChild(a);
    b.appendChild(cb);
    return b;
  }, "No media yet.");
}
function all() { setLogo(); rRoster(); rAch(); rTour(); rNews(); rGal(); rMedia(); }

$("send").onclick = () => {
  const name = $("cn").value.trim(), email = $("ce").value.trim(), msg = $("cm").value.trim();
  if (!name || !msg) { $("cmsg").textContent = "Please enter your name and message."; return; }
  $("cmsg").textContent = "";
  location.href =
    "mailto:contact@example.com?subject=" +
    encodeURIComponent("Message for The Bloodline") +
    "&body=" +
    encodeURIComponent(`${msg}\n\n${name}\n${email}`);
};
all();
