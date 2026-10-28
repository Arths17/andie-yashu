// ============================================================
// CONFIG: the stuff you need to change
// (the timeline, reasons, songs and letter text are in data.js)
// ============================================================
const CONFIG = {
  herName: "Yashu", // change this to her name lol
  myName: "Andie",  // and this one's you

  // YYYY-MM-DD. counts from midnight, your local time
  startDate: "2026-07-30",
  anniversaryDate: "2026-10-30",

  // optional. in spotify hit share > embed, copy the src link, paste it here.
  // looks like "https://open.spotify.com/embed/playlist/XXXXXXXX". leave "" to hide the player
  spotifyEmbed: "https://open.spotify.com/embed/playlist/76Co0sV4MKrZ1ueWhjzShQ",
};

// want to preview the anniversary version? add ?now=2026-10-30 to the url
// (or any date, like ?now=2026-09-01 to see the timer at a different point)


// ---------- little helpers ----------
const $ = (sel) => document.querySelector(sel);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");
const rand = (min, max) => Math.random() * (max - min) + min;

// "2026-07-30" -> local midnight (new Date("2026-07-30") would be UTC and slip a day)
function parseLocal(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const startDate = parseLocal(CONFIG.startDate);
const anniversary = parseLocal(CONFIG.anniversaryDate);

function getNow() {
  const fake = new URLSearchParams(location.search).get("now");
  if (fake) {
    const d = /^\d{4}-\d{2}-\d{2}$/.test(fake) ? parseLocal(fake) : new Date(fake);
    if (!isNaN(d)) return d;
  }
  return new Date();
}

// whole calendar days between two dates (ignores time of day, so DST can't mess it up)
function dayDiff(a, b) {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / 86400000);
}

// add n real calendar months. if the day doesn't exist (like feb 30) use the last day of that month
function addMonths(date, n) {
  const first = new Date(date.getFullYear(), date.getMonth() + n, 1);
  const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return new Date(first.getFullYear(), first.getMonth(), Math.min(date.getDate(), lastDay));
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const prettyDate = (d) => d.toLocaleDateString("en-US", { month: "long", day: "numeric" }).toLowerCase();


// ---------- names ----------
document.querySelectorAll("[data-her]").forEach((el) => (el.textContent = CONFIG.herName));
document.querySelectorAll("[data-me]").forEach((el) => (el.textContent = CONFIG.myName));
$("#since-date").textContent = prettyDate(startDate);
$("#anniv-date").textContent = prettyDate(anniversary);
$("#yours").textContent = signoff;


// ---------- 1. time together + 2. countdown ----------
let confettiFired = false;
let celebrating = false;
let lastState = "";
let cdVisible = false;

function tick() {
  const now = getNow();

  // calendar months first, then leftover days
  let months = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth());
  if (addMonths(startDate, months) > now) months--;
  months = Math.max(months, 0);
  const days = Math.max(dayDiff(addMonths(startDate, months), now), 0);

  const totalDays = Math.max(dayDiff(startDate, now), 0);

  $("#months-days").textContent = `${plural(months, "month")}, ${plural(days, "day")}`;
  $("#total-days").textContent = totalDays;
  $("#clock").textContent = `${pad(now.getHours())}h ${pad(now.getMinutes())}m ${pad(now.getSeconds())}s`;

  // countdown: before, day 90, or the real thing
  const left = dayDiff(now, anniversary);
  const day90 = totalDays === 90 && left > 0;
  celebrating = left <= 0;
  $("#cd-before").hidden = celebrating || day90;
  $("#cd-day90").hidden = !day90;
  $("#cd-after").hidden = !celebrating;
  if (!celebrating && !day90) {
    $("#days-left").textContent = left;
    $("#days-left-label").textContent = left === 1 ? "day left" : "days left";
  }
  if (day90) $("#d90-left").textContent = plural(left, "day");

  // if the day flips while she's looking at this section, pop it right then
  const state = celebrating ? "after" : day90 ? "day90" : "before";
  if (lastState && state !== lastState && state !== "before" && cdVisible) { confettiFired = true; confettiBurst(); }
  lastState = state;
}
tick();
setInterval(tick, 1000);


// ---------- confetti (just a canvas and some rectangles) ----------
function confettiBurst() {
  if (calm) return;
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const colors = ["#f4c9cc", "#d8566f", "#8e1b2e", "#c8963a", "#f7efe0"];
  const bits = [];
  for (let i = 0; i < 150; i++) {
    const fromLeft = i % 2 === 0;
    bits.push({
      x: fromLeft ? innerWidth * 0.1 : innerWidth * 0.9,
      y: innerHeight * 0.85,
      vx: (fromLeft ? 1 : -1) * rand(2, 9),
      vy: rand(-20, -8),
      size: rand(6, 12),
      rot: rand(0, 6.28),
      spin: rand(-0.3, 0.3),
      color: colors[Math.floor(rand(0, colors.length))],
      heart: Math.random() < 0.2,
    });
  }

  let frames = 0;
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits.forEach((b) => {
      b.vy += 0.4;   // gravity
      b.vx *= 0.985; // air
      b.x += b.vx;
      b.y += b.vy;
      b.rot += b.spin;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.fillStyle = b.color;
      if (b.heart) {
        const s = b.size;
        ctx.beginPath();
        ctx.moveTo(0, s / 3);
        ctx.bezierCurveTo(-s, -s / 2, -s / 3, -s, 0, -s / 3);
        ctx.bezierCurveTo(s / 3, -s, s, -s / 2, 0, s / 3);
        ctx.fill();
      } else {
        ctx.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.6);
      }
      ctx.restore();
    });

    frames++;
    const stillFalling = bits.some((b) => b.y < canvas.height + 20);
    if (frames < 300 && stillFalling) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  frame();
}

$("#confetti-btn").addEventListener("click", confettiBurst);
$("#confetti-btn-90").addEventListener("click", confettiBurst);

// pop it the first time the section is on screen, only if the day has come
new IntersectionObserver((entries) => {
  cdVisible = entries[0].isIntersecting;
  if (cdVisible && $("#cd-before").hidden && !confettiFired) {
    confettiFired = true;
    confettiBurst();
  }
}, { threshold: 0.4 }).observe($("#countdown"));


// ---------- fade-in on scroll ----------
const fader = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      fader.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
const fadeIn = (el) => { el.classList.add("reveal"); fader.observe(el); };


// ---------- 3. timeline ----------
timeline.forEach((item, i) => {
  const li = document.createElement("li");
  li.className = "entry";
  // every page gets its own random wobble
  li.style.setProperty("--tilt", rand(-3.5, 3.5).toFixed(1) + "deg");
  li.style.setProperty("--nudge", Math.round(rand(-10, 10)) + "px");

  const fig = document.createElement("figure");
  fig.className = "polaroid tape" + (i % 2 ? " tape-pink" : "");

  const photo = document.createElement("div");
  photo.className = "photo";

  const img = new Image();
  img.alt = item.alt;
  img.loading = "lazy";
  img.decoding = "async";
  // photo isn't there? show the placeholder instead of a broken icon
  img.addEventListener("error", () => {
    photo.classList.add("missing");
    photo.innerHTML = "<span>photo goes here</span>";
    const small = document.createElement("small");
    small.textContent = item.img;
    photo.append(small);
  });
  if (item.pos) img.style.objectPosition = item.pos;
  img.src = item.img;
  photo.append(img);

  const cap = document.createElement("figcaption");
  const date = document.createElement("span");
  date.className = "date";
  date.textContent = item.date;
  cap.append(date, item.caption);

  fig.append(photo, cap);
  li.append(fig);
  $("#timeline").append(li);
  fadeIn(li);
});


// ---------- 4. reasons ----------
// hand picked so no two neighbours lean the same way
const tilts = [-2.5, 1.8, -1, 2.6, -3, 0.8, 2.2, -1.6, 1.2, -2.2, 1.5];

function makeCard(i, extraClass) {
  const li = document.createElement("li");
  li.className = `card v${i % 4} ${extraClass}`.trim();
  li.style.setProperty("--tilt", tilts[i % tilts.length] + "deg");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "flip";
  btn.setAttribute("aria-pressed", "false");

  const front = document.createElement("span");
  front.className = "face front";
  const back = document.createElement("span");
  back.className = "face back";
  back.setAttribute("aria-hidden", "true");

  btn.append(front, back);
  li.append(btn);

  btn.addEventListener("click", () => {
    const flipped = btn.classList.toggle("flipped");
    btn.setAttribute("aria-pressed", flipped);
    front.setAttribute("aria-hidden", flipped);
    back.setAttribute("aria-hidden", !flipped);
  });

  return { li, front, back };
}

// small helper so the face markup stays short
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

reasons.forEach((r, i) => {
  const { li, front, back } = makeCard(i, "");
  front.append(el("span", "num", "reason no. " + pad(i + 1)), el("span", "text", r.front), el("span", "tap", "tap me"));
  back.append(el("span", "num", "no. " + pad(i + 1)), el("p", "", r.back), el("span", "tap", "tap to flip back"));
  $("#reasons").append(li);
});

// the surprise one at the end
{
  const { li, front, back } = makeCard(3, "surprise");
  li.classList.remove("v3");
  front.append(el("span", "text", surprise.front));
  front.insertAdjacentHTML("beforeend", '<svg class="doodle" aria-hidden="true"><use href="#heart"/></svg>');
  back.append(el("h3", "", surprise.title), el("p", "", surprise.text), el("span", "tap", "tap to close"));
  $("#reasons").append(li);
}


// ---------- 5. tate corner ----------
songs.forEach((s, i) => {
  const li = document.createElement("li");
  const body = document.createElement("div");
  body.append(el("div", "track-title", s.title), el("p", "track-note", s.note));
  li.append(el("span", "track-num", pad(i + 1)), body);
  $("#tracklist").append(li);
});

const spotifyBox = $("#spotify");
if (CONFIG.spotifyEmbed) {
  const frame = document.createElement("iframe");
  frame.src = CONFIG.spotifyEmbed;
  frame.title = "our playlist on spotify";
  frame.loading = "lazy";
  frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  spotifyBox.append(frame);
} else {
  spotifyBox.hidden = true;
}


// ---------- 6. letter with typewriter ----------
{
  const box = $("#letter-text");
  const signEl = $("#signoff");
  const lines = [`hey ${CONFIG.herName},`, ...letter];

  // each paragraph has a typed part and a not-yet-typed part (invisible but still holds the space)
  const parts = lines.map((text) => {
    const p = document.createElement("p");
    const done = document.createElement("span");
    const todo = el("span", "todo", text);
    p.append(done, todo);
    box.append(p);
    return { text, done, todo };
  });

  let line = 0;
  let ch = 0;
  let timer;
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    parts.forEach((p) => {
      p.done.textContent = p.text;
      p.todo.textContent = "";
    });
    signEl.classList.add("in");
  }

  function type() {
    const p = parts[line];
    ch++;
    p.done.textContent = p.text.slice(0, ch);
    p.todo.textContent = p.text.slice(ch);

    let wait = 28;
    const last = p.text[ch - 1];
    if (".?!".includes(last)) wait = 260;
    else if (last === ",") wait = 120;

    if (ch >= p.text.length) {
      line++;
      ch = 0;
      if (line >= parts.length) { finish(); return; }
      wait = 450; // breath between paragraphs
    }
    timer = setTimeout(type, wait);
  }

  $("#letter").addEventListener("click", finish);

  // start typing when the letter scrolls into view
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    if (calm) finish();
    else type();
  }, { threshold: 0.35 }).observe($("#letter"));
}
