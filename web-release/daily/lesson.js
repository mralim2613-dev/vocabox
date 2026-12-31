"use strict";
const DEMO = false;
const $ = (id) => document.getElementById(id);
const pics = [];
const paths = {
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  share:
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.6 10.5l6.8-4m-6.8 7 6.8 4",
  copy: "M9 9h12v12H9zM4 15H3V3h12v2",
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .4m-2 3 2 .4",
  fire: "M13 2C15 8 7 8 8 14Q5 13 5 10C0 22 16 26 20 16Q22 9 13 2Z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2",
  cal: "M4 5h16a1 1 0 0 1 1 1v14H3V6a1 1 0 0 1 1-1ZM8 3v4m8-4v4M3 10h18m-13 5h2m4 0h2",
  pin: "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  check: "m5 12 5 5L20 7",
  choice: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Zm2 8 3 3 7-7",
  pair: "M3 5h3c6 0 6 14 12 14h3m-3-3 3 3-3 3M3 19h3q3 0 4-4m4-6q2-4 4-4h3m-3-3 3 3-3 3",
  sort: "M3 5h11M3 12h8M3 19h5M18 8v12m-4-4 4 4 4-4",
  slider:
    "m3 7 4 0m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
  mic: "M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0ZM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8",
  right: "M4 12h16m-7-7 7 7-7 7",
  left: "M20 12H4m7-7-7 7 7 7",
  down: "m6 9 6 6 6-6",
  close: "m6 6 12 12m0-12L6 18",
  zoom: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
  chev: "m3 6 6 6-6 6m7-12 6 6-6 6m7-12 6 6-6 6",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3m0 3v.2",
  save: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  ticket: "M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6Zm13 1v2m0 3v2m0 3v2",
};
function icon(n, w = 20, c = "currentColor") {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="' +
    w +
    '" height="' +
    w +
    '" fill="' +
    (n == "fire" || n == "star" ? c : "none") +
    '" stroke="' +
    c +
    '" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[n] +
    '"/></svg>'
  );
}
const lessons = [];
const stops = [
    "Şəkildə tap",
    "İfadəni seç",
    "Sözləri uyğunlaşdır",
    "Cümləni qur",
    "Təxmin et",
  ],
  icons = ["pin", "choice", "pair", "sort", "slider", "mic"],
  colors = [
    ["#ffead6", "#a75421"],
    ["#dff1d9", "#316335"],
    ["#eae5ff", "#634fa4"],
    ["#deeffc", "#2d668b"],
    ["#f9ebc2", "#93640f"],
    ["#e2ecdb", "#30593b"],
  ];
function tile(i) {
  return (
    '<span class="tile" style="background:' +
    colors[i][0] +
    ";color:" +
    colors[i][1] +
    '">' +
    icon(icons[i], 20) +
    "</span>"
  );
}
const tags = ["İlk addım", "Söz ovçusu", "Hekayəçi", "Dil ustası"],
  rank = (s) => (s === 500 ? 3 : s >= 350 ? 2 : s >= 200 ? 1 : 0);
const key = DEMO ? "vocabox.journey.demo.v1" : "vb.daily.album.2027";
let book = {};
try {
  book = JSON.parse(localStorage.getItem(key)) || {};
} catch {}
for (const [k, v] of Object.entries(book))
  if (
    !v ||
    !Array.isArray(v.points) ||
    v.points.length !== 5 ||
    !v.points.every((x) => Number.isInteger(x) && x >= 0 && x <= 100) ||
    v.score !== v.points.reduce((a, b) => a + b, 0)
  )
    delete book[k];
let day = 0,
  D = lessons[0],
  step = 0,
  points = [],
  answers = [],
  mode = "start",
  pick,
  matched,
  active,
  locked = false,
  practice = false,
  tip = 0,
  rec = null,
  stream,
  interval,
  t0,
  files = [],
  recording = false,
  opening = false;
const score = () => points.reduce((a, b) => a + b, 0);
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify(book));
  } catch {}
};
const btn = (id, name, style = "primary") =>
  '<button id="' + id + '" class="' + style + '">' + name + "</button>";
const click = (id, fn) => {
  if ($(id)) $(id).onclick = fn;
};
const close = () => $("modal").close();
function modal(title, body, zoom = false) {
  const m = $("modal");
  m.className = zoom ? "zoom" : "";
  m.innerHTML =
    '<div class="space"><h3 id="dialogtitle">' +
    title +
    '</h3><button id="close" class="iconbtn" aria-label="Bağla">' +
    icon("close") +
    '</button></div><div class="spacer"></div>' +
    body;
  click("close", close);
  if (!m.open) m.showModal();
}
function zoom() {
  modal(D.title, '<img src="' + pics[day] + '" alt="' + D.alt + '">', true);
}
function stats() {
  let streak = 0,
    max = 0,
    total = 0;
  for (let i = 0; i <= latest; i++) {
    if (book[i]) {
      streak++;
      max = Math.max(streak, max);
      total += book[i].score;
    } else streak = 0;
  }
  return [max, total];
}
function topbar() {
  $("links").innerHTML =
    btn("series", icon("fire", 17, "#e67c2c") + stats()[0] + " gün", "chip") +
    btn("book", icon("book", 18) + "Albom", "chip") +
    btn("help", icon("help", 20), "iconbtn");
  $("help").ariaLabel = "Necə oynanılır?";
  click("book", album);
  click("series", album);
  click("help", () => guide());
}

const epoch = Date.UTC(2027, 0, 1),
  ms = 86400000;
const months =
  "yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr".split(
    " ",
  );
const iso = (i) => new Date(epoch + i * ms).toISOString().slice(0, 10);
const dayName = (i, short = false) => {
  const [y, m, d] = iso(i).split("-");
  return short
    ? d + " " + months[+m - 1].slice(0, 3).toLocaleUpperCase("az") + " " + y
    : +d + " " + months[+m - 1] + " " + y;
};
const todayIndex = () => Math.floor((Date.now() + 4 * 3600000 - epoch) / ms);
let latest = DEMO ? 2 : todayIndex();
function menu(i) {
  if (!DEMO)
    return (
      '<button class="day row" id="day">' +
      icon("cal", 16) +
      dayName(i) +
      "</button>"
    );
  return (
    '<label class="day row">' +
    icon("cal", 16) +
    dayName(i) +
    icon("down", 15) +
    '<select aria-label="Nümunə günü seç" id="day">' +
    lessons
      .map(
        (l, j) =>
          '<option value="' +
          j +
          '" ' +
          (j === i ? "selected" : "") +
          ">" +
          dayName(j).slice(0, -5) +
          " · " +
          l.title +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function openDay(i) {
  if (DEMO || i === day) start(i);
  else
    location.assign(
      i === todayIndex() ? "/dailylesson" : "/dailylesson?date=" + iso(i),
    );
}
function guide(n = 0) {
  const steps = [
    [
      "Bileti aç",
      "Biletin altındakı düyməni sağa sürüşdür və ya ona toxun.",
      0,
    ],
    [
      "Beş dayanacaqdan keç",
      "Hər tapşırıqda cavabını seç, “Yoxla” düyməsinə toxun və izahı oxu. Hər dayanacaqda 100 xal qazana bilərsən.",
      1,
    ],
    [
      "Öz hekayəni danış",
      "İpuclarını oxu. “Səs yaz” düyməsinə toxun və 30–40 saniyə ingiliscə danış. Fərdi rəy üçün sonda göstərilən üç faylı endir.",
      5,
    ],
    [
      "Möhürünü paylaş",
      "“Nəticəni paylaş” düyməsinə toxun və tətbiqi seç. Hekayədə keçid üçün “Hekayə üçün linki kopyala” düyməsindən istifadə et və linki stikerə yapışdır. İlk nəticən albomda qalır." +
        (DEMO ? " Sınaqda 1–3 yanvarı seçə bilərsən." : ""),
      4,
    ],
  ];
  const [label, desc, t] = steps[n];
  modal(
    label,
    '<div class="col"><div class="space">' +
      tile(t) +
      "<strong>" +
      (n + 1) +
      ' / 4</strong></div><p class="desc">' +
      desc +
      "</p>" +
      btn("ok", n === 3 ? "Başlayaq" : "Növbəti") +
      btn("skip", n ? "Geri" : "Təlimatı keç", "tiny") +
      "</div>",
  );
  click("ok", () => (n === 3 ? close() : guide(n + 1)));
  click("skip", () => (n ? guide(n - 1) : close()));
}
function album() {
  const [best, total] = stats();
  const days = Array.from({ length: latest + 1 }, (_, i) => i);
  if (!DEMO) days.reverse();
  const cells = days.map(
    (i) =>
      '<button data-day="' +
      i +
      '" aria-label="' +
      dayName(i) +
      '">' +
      (book[i]
        ? stamp(i, book[i].score)
        : '<div class="blank">' + icon("ticket", 26) + "</div>") +
      dayName(i).slice(0, -5) +
      (iso(i).slice(0, 4) !== iso(latest).slice(0, 4)
        ? " " + iso(i).slice(0, 4)
        : "") +
      "</button>",
  );
  modal(
    "Möhür albomum",
    '<div class="space sm"><b>Ən uzun seriya · ' +
      best +
      " gün</b><b>" +
      total +
      ' xal</b></div><div class="album">' +
      cells.join("") +
      "</div><h3>Titullarım</h3>" +
      tags
        .map(
          (t, i) =>
            '<div class="badges"><span>' +
            t +
            " <small>· " +
            ["0–199", "200–349", "350–499", "500"][i] +
            "</small></span><b>× " +
            Object.values(book).filter((r) => rank(r.score) === i).length +
            "</b></div>",
        )
        .join("") +
      '<p class="desc">Günü seçib həmin dərsə keç. Yalnız ilk nəticə sayılır.</p>' +
      (DEMO ? btn("reset", "Sınaq nəticələrini sil", "tiny") : ""),
  );
  document.querySelectorAll("[data-day]").forEach(
    (b) =>
      (b.onclick = () => {
        close();
        changeDay(+b.dataset.day);
      }),
  );
  click("reset", () => {
    if (recording) return close();
    modal(
      "Albom təmizlənsin?",
      '<p class="desc">Bu sınaqdakı möhürlər, xallar və cari məşq silinəcək.</p><div class="col">' +
        btn("yes", "Təmizlə") +
        btn("no", "Geri", "outline") +
        "</div>",
    );
    click("no", album);
    click("yes", () => {
      book = {};
      save();
      close();
      start(0);
    });
  });
}
function stamp(i, pts) {
  return (
    '<div class="stamp"><div><small>VOCABOX</small><img loading="lazy" alt="" src="' +
    pics[i] +
    '"><small>' +
    dayName(i, true) +
    '</small></div><span class="cancel"><b>' +
    pts +
    "</b>XAL</span></div>"
  );
}
function nextButton() {
  if (DEMO)
    return day < 2
      ? btn("another", "Növbəti günü sına " + icon("right", 17), "tiny")
      : btn("another", "İlk günə qayıt", "tiny");
  return day < todayIndex()
    ? btn("another", "Bugünkü dərsə keç " + icon("right", 17), "tiny")
    : "";
}
function changeDay(i) {
  if (recording || opening) return;
  if (mode === "start" || (mode === "result" && !files.length)) {
    openDay(i);
    return;
  }
  modal(
    "Dərsdən çıxırsan?",
    '<p class="desc">Cari məşq bağlanacaq. Lazımdırsa, əvvəlcə səsini endir.</p><div class="col">' +
      btn("yes", "Dərsdən çıx") +
      btn("no", "Qal", "outline") +
      "</div>",
  );
  click("no", close);
  click("yes", () => {
    close();
    openDay(i);
  });
}
click("home", () => changeDay(day));
function page(html) {
  topbar();
  nav(false);
  $("main").innerHTML = '<div class="arrive">' + html + "</div>";
  window.scrollTo(0, 0);
}
function start(i) {
  day = i;
  D = lessons[day];
  step = 0;
  points = [];
  answers = [];
  mode = "start";
  practice = !!book[day];
  opening = false;
  tip = 0;
  clean();
  page(
    '<div class="space intro"><h1>Günün dərsi</h1>' +
      menu(day) +
      "</div>" +
      '<article class="ticket" id="ticket"><div class="hero"><img src="' +
      pics[day] +
      '" alt="' +
      D.alt +
      '"><div class="space"><div class="meta glass">' +
      icon("clock", 15) +
      '5 dəqiqə</div><button id="zoom" class="iconbtn glass" aria-label="Şəkli böyüt">' +
      icon("zoom", 17) +
      '</button></div><div class="copy"><div class="kicker">İngiliscə danışıq · A2–B1</div><h2 lang="en">' +
      D.title +
      "</h2><p>" +
      D.intro +
      '</p></div></div><div class="contents"><div class="stops"><div class="space stophead"><h3>5 dayanacaq</h3><div class="row points">' +
      icon("star", 15, "#56802c") +
      (practice ? book[day].score + " / " : "") +
      "500 xal</div></div>" +
      stops
        .map(
          (s, j) =>
            '<div class="stop">' +
            tile(j) +
            "<strong>" +
            s +
            "</strong><small>" +
            (practice ? book[day].points[j] + " / " : "") +
            "100 xal</small></div>",
        )
        .join("") +
      '</div><div class="stub"><button class="go" id="go"><span class="handle">' +
      icon("ticket", 25) +
      '</span><span class="goText">' +
      (practice ? "Yenidən məşq et" : "Bileti aç") +
      '</span><span class="arrows">' +
      icon("chev", 20) +
      '</span></button><small>Sağa sürüşdür və ya toxun</small></div></div></article><div class="foot">' +
      icon("mic", 17) +
      'Sonda 30–40 saniyəlik danışıq</div><div class="foot">' +
      btn("how", "Necə oynanılır?", "tiny") +
      (practice ? btn("previous", "İlk nəticəni gör", "tiny") : "") +
      "</div>",
  );
  if (DEMO) $("day").onchange = (e) => start(+e.target.value);
  else click("day", album);
  click("zoom", zoom);
  click("how", () => guide());
  click("previous", () => {
    points = book[day].points.slice();
    practice = false;
    result();
  });
  const g = $("go"),
    h = g.firstChild;
  let x = null,
    dx = 0,
    limit,
    drag = false;
  function begin() {
    if (opening) return;
    opening = true;
    $("day").disabled = true;
    nav(true);
    h.style.transition = "transform .22s";
    h.style.transform =
      "translateX(" + (g.offsetWidth - h.offsetWidth - 12) + "px)";
    g.children[1].style.opacity = 0;
    $("ticket").classList.add("depart");
    setTimeout(() => {
      opening = false;
      ask();
    }, 325);
  }
  g.onpointerdown = (e) => {
    if (opening) return;
    x = e.clientX;
    limit = g.offsetWidth - h.offsetWidth - 12;
    drag = false;
    dx = 0;
    g.setPointerCapture(e.pointerId);
    h.style.transition = "none";
  };
  g.onpointermove = (e) => {
    if (x == null) return;
    dx = Math.min(limit, Math.max(0, e.clientX - x));
    if (dx > 7) drag = true;
    h.style.transform = "translateX(" + dx + "px)";
    g.children[1].style.opacity = Math.max(0, 1 - dx / 90);
  };
  g.onpointerup = (e) => {
    x = null;
    if (dx > limit * 0.53) begin();
    else if (drag) {
      h.style.transition = "transform .2s";
      h.style.transform = "";
      g.children[1].style.opacity = 1;
    }
  };
  g.onpointercancel = () => {
    x = null;
    h.style.transform = "";
    g.children[1].style.opacity = 1;
  };
  g.onclick = (e) => {
    if (!drag || e.detail === 0) begin();
  };
}

function ask() {
  mode = "quiz";
  locked = false;
  pick = null;
  active = null;
  matched = [null, null, null];
  const [x, y, r, find] = D.target;
  let title = [
      find,
      D.q[0],
      "Hansı söz hansı mənanı verir?",
      D.order[0],
      D.num[1],
    ][step],
    hint = [
      "Şəkildə uyğun yerə toxun. Nə qədər yaxın olsan, bir o qədər çox xal qazanarsan.",
      "Ən uyğun cümləni seç.",
      "Əvvəl ingiliscə sözə, sonra mənasına toxun. Cütü dəyişmək üçün yenidən seç.",
      "Sözlərə ardıcıllıqla toxun. Sözü geri qaytarmaq üçün ona yenidən toxun.",
      "Mətni oxu və cavabı sürüşdürərək seç. Yaxın cavab da xal gətirir.",
    ][step];
  let body = [
    '<button class="photo pin" id="spot" aria-label="Şəkildə yeri seç. Ox düymələri ilə hərəkət edə bilərsən."><img draggable="false" src="' +
      pics[day] +
      '" alt="' +
      D.alt +
      '"><i id="marker" hidden></i></button>',
    '<div class="col">' +
      D.q[1]
        .map(
          (s, i) =>
            '<button class="choice" data-i="' +
            i +
            '"><span class="key">' +
            "ABCD"[i] +
            "</span>" +
            s +
            "</button>",
        )
        .join("") +
      "</div>",
    '<div class="pairgrid" id="match"></div>',
    '<div class="bank line" id="sentence"></div><div class="bank" id="words"></div>',
    '<div class="phrase">' +
      D.num[0] +
      '</div><div class="scale"><div class="scoreBig"><output id="guess">5</output> <small>' +
      D.unit +
      '</small></div><input type="range" id="range" min="0" max="20" value="5" aria-label="Təxmin"><div class="space sm"><span>0</span><span>20</span></div></div>',
  ][step];
  page(
    '<div class="narrow"><div class="space"><button class="tiny" id="back">' +
      icon("left", 17) +
      ' Bilet</button><span class="row points">' +
      icon("star", 16, "#628334") +
      '<span id="total">' +
      score() +
      ' / 500 xal</span></span></div><div id="progress" class="progress"></div><section class="panel"><div class="row qhead">' +
      tile(step) +
      '<span class="kicker">' +
      (step + 1) +
      " / 5 · " +
      stops[step].toLocaleUpperCase("az") +
      "</span></div><h2>" +
      title +
      '</h2><p class="desc">' +
      hint +
      "</p>" +
      body +
      '<div id="reply" role="status"></div><div class="spacer"></div>' +
      btn("check", "Yoxla") +
      '</section><div class="foot">' +
      (practice ? "Təkrar məşq · İlk nəticən albomda qalır" : D.title) +
      "</div></div>",
  );
  click("back", () => changeDay(day));
  $("check").disabled = true;
  click("check", grade);
  progress();
  if (step === 0) {
    const p = $("spot");
    function mark(a, b) {
      if (locked) return;
      pick = [Math.min(100, Math.max(0, a)), Math.min(100, Math.max(0, b))];
      $("marker").hidden = false;
      $("marker").style.cssText = "left:" + pick[0] + "%;top:" + pick[1] + "%";
      $("check").disabled = false;
    }
    p.onclick = (e) => {
      let b = p.getBoundingClientRect();
      if (e.detail === 0) mark(...(pick || [50, 50]));
      else
        mark(
          ((e.clientX - b.x) * 100) / b.width,
          ((e.clientY - b.y) * 100) / b.height,
        );
    };
    p.onkeydown = (e) => {
      const v = {
        ArrowUp: [0, -2],
        ArrowLeft: [-2, 0],
        ArrowRight: [2, 0],
        ArrowDown: [0, 2],
      }[e.key];
      if (v) {
        e.preventDefault();
        let [a, b] = pick || [50, 50];
        mark(a + v[0], b + v[1]);
      }
    };
  } else if (step === 1) {
    document.querySelectorAll(".choice").forEach(
      (b) =>
        (b.onclick = () => {
          if (locked) return;
          pick = +b.dataset.i;
          document
            .querySelectorAll(".choice")
            .forEach((x) => x.classList.toggle("selected", x === b));
          $("check").disabled = false;
        }),
    );
  } else if (step === 2) matchUI();
  else if (step === 3) {
    pick = [];
    orderUI();
  } else {
    const r = $("range");
    function update() {
      pick = +r.value;
      $("guess").textContent = pick;
      $("check").disabled = false;
    }
    r.oninput = r.onclick = update;
    r.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") update();
    };
  }
}
function progress() {
  $("progress").innerHTML = stops
    .map(
      (_, i) =>
        '<span class="' +
        (i < points.length ? "done" : i === step ? "here" : "") +
        '"></span>',
    )
    .join("");
}
function matchUI() {
  const labels = ["A", "B", "C"],
    seq = day % 2 ? [1, 2, 0] : [2, 0, 1];
  let html = "";
  for (let i = 0; i < 3; i++) {
    let v = seq[i],
      idx = matched.indexOf(v);
    let cls = (a, b) => (locked ? (a === b ? "right" : "wrong") : "");
    html +=
      '<button class="pair ' +
      (active === i ? "selected" : cls(matched[i], i)) +
      '" data-l="' +
      i +
      '">' +
      D.pairs[i][0] +
      '<span class="key" style="background:' +
      colors[i][0] +
      '">' +
      labels[i] +
      '</span></button><button class="pair ' +
      cls(idx, v) +
      '" data-r="' +
      v +
      '"><span class="key" style="background:' +
      (idx < 0 ? "#edf2eb" : colors[idx][0]) +
      '">' +
      (labels[idx] || "·") +
      "</span>" +
      D.pairs[v][1] +
      "</button>";
  }
  $("match").innerHTML = html;
  document.querySelectorAll("[data-l]").forEach((b) => {
    b.disabled = locked;
    b.onclick = () => {
      active = +b.dataset.l;
      matchUI();
    };
  });
  document.querySelectorAll("[data-r]").forEach((b) => {
    b.disabled = locked || active === null;
    b.onclick = () => {
      let i = +b.dataset.r,
        prev = matched.indexOf(i);
      if (prev !== -1) matched[prev] = matched[active];
      matched[active] = i;
      active = null;
      matchUI();
    };
  });
  $("check").disabled = matched.includes(null) || active !== null;
}
function orderUI() {
  let w = D.order[1];
  let bank = w.length === 5 ? [3, 1, 4, 0, 2] : [2, 3, 1, 0];
  function chip(i) {
    return '<button class="word" data-word="' + i + '">' + w[i] + "</button>";
  }
  $("sentence").innerHTML =
    pick.map(chip).join("") || "<small>Cümləni burada qur</small>";
  $("words").innerHTML = bank
    .filter((i) => !pick.includes(i))
    .map(chip)
    .join("");
  $("check").disabled = pick.length !== w.length;
  document.querySelectorAll("[data-word]").forEach(
    (b) =>
      (b.onclick = () => {
        if (locked) return;
        let i = +b.dataset.word;
        if (pick.includes(i)) pick.splice(pick.indexOf(i), 1);
        else pick.push(i);
        orderUI();
      }),
  );
}
function grade() {
  if (locked) return;
  locked = true;
  let pts = 0,
    note = "",
    name = "";
  if (step === 0) {
    const [x, y, r] = D.target;
    let dist = Math.hypot(pick[0] - x, (pick[1] - y) * 0.667);
    pts = Math.max(0, 100 - 5 * Math.ceil(Math.max(0, dist - r) * 1.3));
    $("spot").insertAdjacentHTML(
      "beforeend",
      '<b style="left:' +
        x +
        "%;top:" +
        y +
        "%;width:" +
        r * 2 +
        '%;aspect-ratio:1"></b>',
    );
    $("spot").disabled = true;
    note = D.target[4];
  } else if (step === 1) {
    let key = D.q[2];
    pts = pick === key ? 100 : 0;
    document.querySelectorAll(".choice").forEach((b, i) => {
      b.disabled = true;
      b.classList.remove("selected");
      if (i === key) b.classList.add("right");
      else if (pick === i) b.classList.add("wrong");
    });
    note = D.q[3];
  } else if (step === 2) {
    let count = matched.filter((v, i) => v === i).length;
    pts = Math.round((100 * count) / 3);
    name = count + " / 3 uyğunluq";
    note = D.pairs.map((p) => p.join(" — ")).join("<br>");
    matchUI();
  } else if (step === 3) {
    let w = D.order[1],
      n = pick.filter((v, i) => i && pick[i - 1] === v - 1).length;
    pts = Math.round((n * 100) / (w.length - 1));
    note =
      "<strong>" +
      w.join(" ") +
      "</strong><br>" +
      D.order[2] +
      (pts === 100
        ? ""
        : "<br>Düz ardıcıllıqda olan hər yanaşı söz cütü xal gətirir.");
    document.querySelectorAll(".word").forEach((b) => (b.disabled = true));
    $("words").style.minHeight = "0";
  } else {
    pts = Math.max(0, 100 - 10 * Math.abs(pick - D.num[2]));
    $("range").disabled = true;
    note =
      "<strong>Düzgün cavab — " +
      D.num[2] +
      " " +
      D.unit +
      "</strong><br>" +
      D.num[3];
  }
  points.push(pts);
  answers.push(note);
  progress();
  $("total").textContent = score() + " / 500 xal";
  $("reply").innerHTML =
    '<div class="feedback ' +
    (pts < 60 ? "miss" : "") +
    '"><div class="space"><span>' +
    (name ||
      (pts === 100 ? "Düz tapdın!" : pts ? "Yaxın idin!" : "Bir də baxaq")) +
    "</span><span>+" +
    pts +
    " xal</span></div><p>" +
    note +
    "</p></div>";
  $("check").disabled = false;
  $("check").innerHTML =
    (step === 4 ? "Danışığa keç" : "Növbəti dayanacaq") + icon("right");
  click("check", () => {
    if (++step < 5) ask();
    else {
      if (!practice) {
        book[day] = { points: points.slice(), score: score() };
        save();
      }
      speak();
    }
  });
  $("check").scrollIntoView({ block: "nearest" });
}
function speak() {
  mode = "voice";
  page(
    '<div class="space intro"><h1>Söz səndədir</h1><span class="row points">' +
      icon("star", 15, "#628334") +
      score() +
      ' xal</span></div><div class="speech"><div><button id="zoom" class="photo"><img alt="' +
      D.alt +
      '" src="' +
      pics[day] +
      '"><span class="glass openImg">' +
      icon("zoom", 18) +
      '</span></button><div class="foot">' +
      D.title +
      '</div></div><section class="panel col"><h3>' +
      D.intro +
      '</h3><p class="sm">İpuclarına bax, sonra ingiliscə 30–40 saniyə öz versiyanı danış.</p><div id="hint" class="hint"></div><div class="sm">İşlədə biləcəyin sözlər</div><div class="row" style="flex-wrap:wrap">' +
      D.pairs.map((p) => '<span class="key">' + p[0] + "</span>").join("") +
      "</div>" +
      btn("record", icon("mic") + "Səs yaz") +
      '<div id="recinfo" role="status" class="sm"></div><div id="audio"></div>' +
      btn("finish", "Nəticəni gör " + icon("right"), "outline") +
      "</section></div>",
  );
  click("zoom", zoom);
  showHint();
  click("record", record);
  click("finish", result);
  if (files.length) listen();
}
function showHint() {
  $("hint").innerHTML =
    '<div class="space"><small>İpucu ' +
    (tip + 1) +
    ' / 5</small><div class="row"><button id="prev" class="iconbtn" aria-label="Əvvəlki ipucu">' +
    icon("left", 16) +
    '</button><button id="next" class="iconbtn" aria-label="Növbəti ipucu">' +
    icon("right", 16) +
    "</button></div></div><p>" +
    D.hints[tip][0] +
    "</p><em>" +
    D.hints[tip][1] +
    "</em>";
  click("prev", () => {
    tip = (tip + 4) % 5;
    showHint();
  });
  click("next", () => {
    tip = (tip + 1) % 5;
    showHint();
  });
}
function clean() {
  files.forEach((f) => URL.revokeObjectURL(f.url));
  files = [];
}
function prepare(blob) {
  clean();
  const prompt =
    "İngilis dili müəllimi kimi səs yazımı dinlə və şəkil təsviri ilə tutuşdur. Səsi eşitmirsənsə, bunu bildir və danışığımı uydurma. Şəxsi ehtimalları səhv sayma. Eşitdiyin bir ifadəmi sitat gətir. Azərbaycan dilində bir güclü tərəfimi və vacib düzəlişləri izah et. Tələffüzü yalnız aydın eşidirsənsə şərh et. Fikrimi üç təbii ingilis cümləsi ilə yaz. Beş faydalı ifadə və tərcümə ver. Sonda yeni bir danışıq sualı soruş.";
  const context = [D.title, D.alt, ...D.hints.map((a) => a[0])].join("\n");
  files = [
    blob,
    new Blob([prompt], { type: "text/plain;charset=utf-8" }),
    new Blob([context], { type: "text/plain;charset=utf-8" }),
  ].map((b, i) => ({
    url: URL.createObjectURL(b),
    label: ["Səs yazım", "Təhlil təlimatı", "Şəkil təsviri"][i],
    name: ["cavab.wav", "analiz.txt", "sekil-tesviri.txt"][i],
  }));
}
function listen() {
  $("audio").innerHTML = '<audio controls src="' + files[0].url + '"></audio>';
  $("record").innerHTML = icon("mic") + "Yenidən yaz";
  $("finish").className = "pale";
  $("finish").textContent = "Nəticə və fərdi rəy";
}
async function wav(blob) {
  const decoder = new OfflineAudioContext(1, 1, 16000);
  const decoded = await decoder.decodeAudioData(await blob.arrayBuffer());
  const samples = decoded.getChannelData(0);
  if (samples.length < 4000) throw new Error("short");
  const data = new DataView(new ArrayBuffer(44 + samples.length * 2));
  function label(pos, text) {
    for (let i = 0; i < text.length; i++)
      data.setUint8(pos + i, text.charCodeAt(i));
  }
  label(0, "RIFF");
  data.setUint32(4, data.byteLength - 8, true);
  label(8, "WAVEfmt ");
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, 1, true);
  data.setUint32(24, decoded.sampleRate, true);
  data.setUint32(28, decoded.sampleRate * 2, true);
  data.setUint16(32, 2, true);
  data.setUint16(34, 16, true);
  label(36, "data");
  data.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) =>
    data.setInt16(44 + 2 * i, Math.min(1, Math.max(-1, sample)) * 32767, true),
  );
  return new Blob([data], { type: "audio/wav" });
}

function release() {
  clearInterval(interval);
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
}
function nav(disabled) {
  for (let id of ["home", "book", "series"]) $(id).disabled = disabled;
}
function enable() {
  nav(false);
  recording = false;
  $("finish").disabled = false;
  $("record").disabled = false;
  $("record").className = "primary";
  $("record").innerHTML = icon("mic") + "Səs yaz";
  if (files.length) listen();
}
function fallback() {
  enable();
  $("recinfo").innerHTML =
    'Mikrofon açılmadı. Mikrofona icazə ver və ya telefonunda səsini yazıb buraya əlavə et.<br><label class="tiny outline" style="display:grid;place-items:center;margin-top:8px;position:relative">Səs faylı seç<input id="upload" type="file" accept="audio/*" style="position:absolute;inset:0;width:100%;opacity:0"></label>';
  $("upload").onchange = async (e) => {
    let f = e.target.files[0];
    if (!f) return;
    recording = true;
    nav(true);
    $("finish").disabled = $("record").disabled = true;
    try {
      prepare(await wav(f));
      $("recinfo").textContent = "Səs hazırdır.";
    } catch {
      $("recinfo").textContent = "Səs açılmadı. Başqa yazı ilə sına.";
    } finally {
      enable();
    }
  };
}
async function record() {
  if (recording) {
    if (rec?.state === "recording") {
      rec.stop();
      $("record").disabled = true;
    }
    return;
  }
  recording = true;
  nav(true);
  $("finish").disabled = $("record").disabled = true;
  $("recinfo").textContent = "";
  $("audio").innerHTML = "";
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec = new MediaRecorder(stream);
    let chunks = [];
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    rec.onstop = async () => {
      release();
      try {
        prepare(await wav(new Blob(chunks, { type: rec.mimeType })));
        $("recinfo").textContent = "Səs hazırdır. Dinlə və ya yenidən danış.";
      } catch {
        $("recinfo").textContent = "Bir az daha uzun danışıb yenidən sına.";
      } finally {
        enable();
      }
    };
    rec.start();
    t0 = performance.now();
    $("record").disabled = false;
    $("record").className = "primary recording";
    function tick() {
      let s = Math.floor((performance.now() - t0) / 1000);
      $("record").innerHTML =
        "<i></i> Dayandır · 00:" + String(Math.min(s, 59)).padStart(2, "0");
      if (s >= 60 && rec.state === "recording") rec.stop();
    }
    tick();
    interval = setInterval(tick, 200);
  } catch {
    release();
    fallback();
  }
}
window.addEventListener("pagehide", () => {
  if (rec?.state === "recording") rec.stop();
  release();
});

function result() {
  mode = "result";
  let s = score();
  page(
    '<div class="narrow"><div class="space intro"><h1>' +
      (practice ? "Məşq nəticən" : "Günün möhürü") +
      "</h1>" +
      btn("showAlbum", "Albom " + icon("book", 16), "chip") +
      "</div>" +
      '<div class="panel passport col"><div class="ticketEnd"><div class="summary"><div><div class="kicker">' +
      dayName(day).toLocaleUpperCase("az") +
      '</div><div class="scoreBig">' +
      s +
      "<span> / 500</span></div><h2>" +
      tags[rank(s)] +
      '</h2></div><div class="earn">' +
      stamp(day, s) +
      '</div></div></div><p class="sm">' +
      (practice
        ? "Albomda ilk nəticən qalır — " + book[day].score + " xal."
        : "“" + D.title + "” möhürü albomuna əlavə olundu.") +
      '</p><div class="receipt">' +
      points.map((n, i) => "<div>" + tile(i) + n + " xal</div>").join("") +
      "</div>" +
      (answers.length ? btn("review", "Cavabların izahı", "tiny") : "") +
      btn("shareResult", icon("share") + "Nəticəni paylaş", "pale") +
      btn("storyOpen", icon("link", 18) + "Hekayə üçün linki kopyala", "tiny") +
      (files.length
        ? btn("feedback", icon("save") + "Fərdi rəy al")
        : btn("talk", icon("mic") + "Danışığı məşq et")) +
      btn(
        "shareOther",
        icon("save", 16) + "Şəkli endir və linki götür",
        "tiny",
      ) +
      btn("retry", "Yenidən oyna", "outline") +
      nextButton() +
      "</div></div>",
  );
  enableShare();
  click("showAlbum", album);
  click("talk", speak);
  click("another", () => changeDay(DEMO ? (day + 1) % 3 : todayIndex()));
  click("retry", () => {
    if (files.length) {
      modal(
        "Yenidən oynamaq istəyirsən?",
        '<p class="desc">Lazımdırsa, əvvəlcə öz səsini endir.</p><div class="col">' +
          btn("yes", "Yenidən oyna") +
          btn("no", "Geri", "outline") +
          "</div>",
      );
      click("no", close);
      click("yes", () => {
        close();
        start(day);
        ask();
      });
    } else {
      start(day);
      ask();
    }
  });
  click("review", () =>
    modal(
      "Cavabların izahı",
      answers
        .map(
          (n, i) =>
            '<div class="out"><div class="space"><b>' +
            stops[i] +
            "</b><small>" +
            points[i] +
            ' xal</small></div><p class="sm" style="margin-top:6px">' +
            n +
            "</p></div>",
        )
        .join(""),
    ),
  );
  click("feedback", () => {
    modal(
      "Fərdi rəy al",
      '<div class="col"><h3>1. Üç faylı endir</h3><small>Hər birinə ayrıca toxun.</small>' +
        files
          .map(
            (f) =>
              '<a download="' +
              f.name +
              '" class="download" href="' +
              f.url +
              '"><span>' +
              f.label +
              "<br><small>" +
              f.name +
              "</small></span>" +
              icon("save") +
              "</a>",
          )
          .join("") +
        '<div class="demoGuide"><h3>2. Yeni söhbət aç</h3><p>Səsi qəbul edən süni intellekt tətbiqində <b>+ → Fayllar → Endirilənlər</b> bölməsini aç. Üç faylı eyni söhbətə əlavə et.</p></div><div class="demoGuide"><h3>3. Göndər</h3><p>Üç fayl da görünəndə “Göndər” düyməsinə toxun. Mətn tələb olunarsa, “Təlimata uyğun olaraq səsimi təhlil et” yaz.</p><button class="tiny" id="phraseCopy">Cümləni kopyala</button></div>' +
        btn("again", "Təkrar danış", "outline") +
        "</div>",
    );
    document.querySelectorAll(".download").forEach(
      (a) =>
        (a.onclick = () => {
          a.classList.add("used");
          a.querySelector("svg").outerHTML = icon("check");
        }),
    );
    click("phraseCopy", async () => {
      try {
        await navigator.clipboard.writeText(
          "Təlimata uyğun olaraq səsimi təhlil et",
        );
        $("phraseCopy").textContent = "Kopyalandı";
      } catch {
        $("phraseCopy").textContent = "Cümləni seçib kopyala";
      }
    });
    click("again", () => {
      close();
      speak();
    });
  });
}

// Generate the file before a tap so native sharing keeps user activation.
const invitation = "Gündəlik 5 dəqiqəni ingilis dilinə ayır";
function lessonLink(i) {
  return (
    (DEMO ? "https://vocaboxmd.vercel.app" : location.origin) +
    "/dailylesson?date=" +
    iso(i)
  );
}
function drawCode(ctx, link, left, top, size) {
  const qr = qrcode(0, "M");
  qr.addData(link);
  qr.make();
  const n = qr.getModuleCount(),
    pixel = Math.floor(size / (n + 8)),
    margin = Math.floor((size - pixel * n) / 2);
  ctx.fillStyle = "#103c31";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (qr.isDark(y, x))
        ctx.fillRect(
          left + margin + x * pixel,
          top + margin + y * pixel,
          pixel,
          pixel,
        );
}
async function picture(src) {
  const im = new Image();
  await new Promise((ok, bad) => {
    im.onload = ok;
    im.onerror = bad;
    im.src = src;
  });
  return im;
}
async function poster(data, story = false) {
  const { url, date, title, pts, sum, img } = data;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = story ? 1920 : 1350;
  const c = canvas.getContext("2d"),
    ink = "#103f33",
    ivory = "#fffdef",
    lime = "#d5fa88";
  const box = (x, y, w, h, r, fill) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = fill;
    c.fill();
  };
  const line = (
    str,
    x,
    y,
    sz,
    weight,
    color,
    max,
    align = "left",
    family = "Arial, sans-serif",
  ) => {
    c.font = weight + " " + sz + "px " + family;
    c.fillStyle = color;
    c.textAlign = align;
    if (c.measureText(str).width > max)
      c.font =
        weight +
        " " +
        Math.floor((sz * max) / c.measureText(str).width) +
        "px " +
        family;
    c.fillText(str, x, y, max);
  };
  const [photo, logo] = await Promise.all(
    [img, document.querySelector(".brand img").src].map((src) =>
      picture(src).catch(() => null),
    ),
  );
  let grad = c.createLinearGradient(0, 0, 960, canvas.height);
  grad.addColorStop(0, "#225d48");
  grad.addColorStop(1, "#0b342e");
  c.fillStyle = grad;
  c.fillRect(0, 0, 1080, canvas.height);
  if (story) {
    // Keep the photo below the header and leave the bottom free for a real link sticker.
    c.save();
    for (const [x, y] of [
      [-90, 1900],
      [1220, -80],
      [1160, 2000],
    ]) {
      for (let r = 290; r <= 600; r += 38) {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.strokeStyle = "rgba(198,239,147,.095)";
        c.lineWidth = 3;
        c.stroke();
      }
    }
    c.restore();
    c.translate(0, 155);
  }
  c.save();
  box(42, 42, 996, 978, 44, ivory);
  c.clip();
  if (photo) {
    const scale = Math.max(996 / photo.width, 530 / photo.height);
    c.drawImage(
      photo,
      540 - (photo.width * scale) / 2,
      307 - (photo.height * scale) / 2,
      photo.width * scale,
      photo.height * scale,
    );
  } else {
    c.fillStyle = ink;
    c.fillRect(42, 42, 996, 530);
  }
  grad = c.createLinearGradient(0, 42, 0, 572);
  grad.addColorStop(0, "rgba(5,22,18,.58)");
  grad.addColorStop(0.34, "rgba(5,22,18,0)");
  grad.addColorStop(0.55, "rgba(5,22,18,.05)");
  grad.addColorStop(1, "rgba(6,30,24,.97)");
  c.fillStyle = grad;
  c.fillRect(42, 42, 996, 530);
  if (logo) c.drawImage(logo, 92, 87, 65, 65);
  line("Vocabox", 172, 136, 50, 800, "white", 300);
  line(date, 982, 436, 29, 700, ivory, 320, "right");
  line("G Ü N Ü N   D Ə R S İ", 96, 436, 24, 700, lime, 790);
  line(title, 92, 521, 78, 700, ivory, 884, "left", "Georgia,serif");
  c.fillStyle = ivory;
  c.fillRect(42, 572, 996, 456);
  line(String(sum), 90, 735, 143, 800, ink, 270);
  const xp = 90 + c.measureText(String(sum)).width;
  line("/ 500", xp + 18, 733, 56, 700, "#547268", 163);
  box(555, 638, 424, 98, 49, "#dff5ba");
  line(tags[rank(sum)], 767, 703, 48, 700, ink, 356, "center", "Georgia,serif");
  c.setLineDash([12, 13]);
  c.strokeStyle = "#a7b8a7";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(65, 789);
  c.lineTo(1015, 789);
  c.stroke();
  c.setLineDash([]);
  pts.forEach((v, i) => {
    const x = 172 + 184 * i;
    box(x - 43, 831, 86, 86, 27, colors[i][0]);
    c.save();
    c.translate(x - 26, 848);
    c.scale(52 / 24, 52 / 24);
    c.lineWidth = 1.85;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.strokeStyle = colors[i][1];
    c.stroke(new Path2D(paths[icons[i]]));
    c.restore();
    line(v + " xal", x, 970, 34, 700, ink, 168, "center");
  });
  c.restore();
  for (const x of [42, 1038]) {
    c.fillStyle = x === 42 ? "#184c3e" : "#103c32";
    c.beginPath();
    c.arc(x, 789, 21, 0, Math.PI * 2);
    c.fill();
  }
  line("Gündəlik 5 dəqiqəni", 64, story ? 1162 : 1135, 66, 800, ivory, 697);
  line("ingilis dilinə ayır", 64, story ? 1244 : 1211, 66, 800, lime, 697);
  if (!story)
    line(new URL(url).host + "/dailylesson", 68, 1288, 33, 500, "#deeee0", 683);
  box(782, 1064, 244, 244, 26, "#fff");
  drawCode(c, url, 782, 1064, 244);
  const blob = await new Promise((ok) => canvas.toBlob(ok, "image/png"));
  if (!blob) throw new Error("PNG");
  return new File(
    [blob],
    "Vocabox-" + data.iso + (story ? "-story" : "") + ".png",
    { type: "image/png" },
  );
}

// Link stickers belong to the Story editor. Keep URL and story image separate.
async function copyAddress(area) {
  try {
    await navigator.clipboard.writeText(area.value);
    return true;
  } catch {}
  if (!area.isConnected) return false;
  area.focus({ preventScroll: true });
  area.select();
  area.setSelectionRange(0, area.value.length);
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  }
}
function storyPanel(data) {
  modal(
    "Hekayəyə keçid əlavə et",
    '<div class="storySheet col">' +
      '<div class="storyLink"><span class="row" role="status" id="storyStatus">Dərsin linki</span>' +
      '<div class="row"><input id="storyURL" readonly aria-label="Dərsin linki"><button id="storyCopy" aria-label="Linki kopyala" class="iconbtn">' +
      icon("copy", 18) +
      "</button></div></div>" +
      '<div class="storyBody"><div class="storyMini"><img hidden id="storyThumb" alt="Hekayə üçün nəticə şəkli"><span hidden id="stickerHint">' +
      icon("link", 10) +
      "Dərsə başla</span></div>" +
      "<ol><li>Şəkli endir və yeni hekayə aç.</li><li>Şəkli seç. Yuxarıda <b>Stikerlər → Bağlantı (Link)</b> seç.</li><li>Linki yapışdır, stikerə <b>“Dərsə başla”</b> yaz və onu şəklin aşağısına yerləşdir.</li></ol></div>" +
      '<p class="sm">Keçid yalnız stikeri əlavə edəndə işləyəcək.</p>' +
      '<div class="col" id="storyActions"><small role="status">Şəkil hazırlanır…</small></div></div>',
  );
  const dialog = $("modal"),
    area = $("storyURL"),
    status = $("storyStatus"),
    actions = $("storyActions"),
    thumb = $("storyThumb"),
    hint = $("stickerHint");
  area.value = data.url;
  area.onclick = () => area.select();
  async function copy() {
    const done = await copyAddress(area);
    if (!area.isConnected) return;
    status.innerHTML = done
      ? icon("check", 18) + "Dərsin linki kopyalandı"
      : "Linki seçib kopyala";
    if (done) {
      area.setSelectionRange(0, 0);
      area.blur();
      area.scrollLeft = 0;
    }
  }
  click("storyCopy", copy);
  copy();
  let active = true,
    objectURL;
  function dispose() {
    if (dialog.open && actions.isConnected) return;
    dialog.removeEventListener("close", dispose);
    active = false;
    if (objectURL) URL.revokeObjectURL(objectURL);
  }
  dialog.addEventListener("close", dispose);
  poster(data, true)
    .then((file) => {
      if (!active || !actions.isConnected) return;
      objectURL = URL.createObjectURL(file);
      thumb.src = objectURL;
      thumb.hidden = hint.hidden = false;
      const payload = { files: [file] };
      let native = false;
      try {
        native =
          !!navigator.share &&
          (!navigator.canShare || navigator.canShare(payload));
      } catch {}
      actions.innerHTML =
        '<a id="saveStory" class="primary" href="' +
        objectURL +
        '" download="' +
        file.name +
        '">' +
        icon("save", 20) +
        "Hekayə şəklini endir</a>" +
        (native
          ? btn("sendStory", icon("share", 18) + "Şəkli paylaş", "outline")
          : "") +
        '<small id="storyNote" role="status"></small>';
      click("sendStory", async () => {
        try {
          await navigator.share(payload);
        } catch (e) {
          if (e.name !== "AbortError" && $("storyNote"))
            $("storyNote").textContent = "Şəkli endirib qalereyadan seç.";
        }
      });
    })
    .catch(() => {
      if (active)
        actions.textContent =
          "Şəkil hazırlanmadı. Pəncərəni bağla və yenidən sına.";
    });
}

function shareOptions(data, file) {
  const all = data.text + "\n" + data.url;
  let objectURL = file ? URL.createObjectURL(file) : null;
  modal(
    "Nəticəni paylaş",
    '<div class="col shareOptions">' +
      (file
        ? '<img class="poster" alt="Nəticə kartı" src="' +
          objectURL +
          '"><a class="primary" id="saveCard" download="' +
          file.name +
          '" href="' +
          objectURL +
          '">' +
          icon("save") +
          "Şəkli endir</a>"
        : "<p>Şəkli hazırlamaq alınmadı. Keçidi ayrıca göndərə bilərsən.</p>") +
      '<textarea readonly id="shareText" rows="4" aria-label="Dəvət və dərsin linki"></textarea>' +
      btn("copyLink", icon("copy") + "Mətni və linki kopyala", "pale") +
      (navigator.share
        ? btn("sendLink", "Yalnız mətni və linki paylaş", "outline")
        : "") +
      '<small id="copied" role="status">' +
      (file ? "Şəkli göndərərkən mətni də əlavə et." : "") +
      "</small></div>",
  );
  const area = $("shareText");
  area.value = all;
  $("modal").addEventListener(
    "close",
    () => {
      if (objectURL) URL.revokeObjectURL(objectURL);
    },
    { once: true },
  );
  function selectText() {
    area.focus();
    area.select();
    area.setSelectionRange(0, all.length);
  }
  click("copyLink", async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(all);
      success = true;
    } catch {
      selectText();
      try {
        success = document.execCommand("copy");
      } catch {}
    }
    if ($("copied"))
      $("copied").textContent = success
        ? "Mətn və link kopyalandı."
        : "Seçilmiş mətnə toxunub “Kopyala” seç.";
  });
  click("sendLink", async () => {
    try {
      await navigator.share({ text: data.text, url: data.url });
    } catch (e) {
      if (e.name !== "AbortError") selectText();
    }
  });
}
function enableShare() {
  const node = $("shareResult"),
    other = $("shareOther");
  const data = {
    iso: iso(day),
    date: dayName(day),
    title: D.title,
    img: pics[day],
    pts: points.slice(),
    sum: score(),
    url: lessonLink(day),
    text:
      invitation +
      "\n" +
      D.title +
      " · " +
      score() +
      "/500 xal · " +
      tags[rank(score())],
  };
  node.disabled = true;
  let file;
  poster(data)
    .then((f) => {
      file = f;
    })
    .catch(() => {})
    .finally(() => {
      node.disabled = false;
      other.disabled = false;
    });
  $("shareOther").disabled = true;
  click("shareOther", () => shareOptions(data, file));
  click("storyOpen", () => storyPanel(data));
  node.onclick = async () => {
    const payload = { text: data.text, url: data.url, files: [file] };
    try {
      if (
        file &&
        navigator.share &&
        (!navigator.canShare || navigator.canShare(payload))
      ) {
        node.disabled = true;
        await navigator.share(payload);
        return;
      }
    } catch (e) {
      if (e.name === "AbortError") return;
    } finally {
      node.disabled = false;
    }
    if (node.isConnected) shareOptions(data, file);
  };
}

async function getJSON(key) {
  if (!/^[a-z0-9_-]+$/.test(key)) throw Error("Invalid name");
  const r = await fetch("/daily/" + key + ".json", { cache: "no-store" });
  if (!r.ok) throw Error(key);
  return r.json();
}
function validLesson(value, name) {
  // Lesson copy is plain text. Reject markup before rendering expressions or alt attributes.
  const safe = (v) =>
    typeof v === "number"
      ? Number.isFinite(v)
      : typeof v === "string"
        ? !!v.trim() && !/[<>&"]/.test(v)
        : Array.isArray(v) && v.every(safe);
  const {
    title,
    alt,
    photo,
    intro,
    target,
    q,
    pairs,
    order,
    num,
    unit,
    hints,
  } = value;
  return (
    photo === name + ".webp" &&
    safe([title, alt, intro, target, q, pairs, order, num, unit, hints]) &&
    target.length === 5 &&
    q[1].length === 4 &&
    pairs.length === 3 &&
    [4, 5].includes(order[1].length) &&
    hints.length === 5
  );
}
async function init() {
  if (latest < 0) {
    $("main").innerHTML =
      '<div class="panel"><h2>İlk dərs 1 yanvarda açılacaq.</h2><a href="/">Ana səhifə</a></div>';
    return;
  }
  const selected = new URLSearchParams(location.search).get("date");
  const offset = (Date.parse(selected) - epoch) / ms;
  const idx =
    Number.isInteger(offset) &&
    offset >= 0 &&
    offset <= latest &&
    iso(offset) === selected
      ? offset
      : latest;
  const { days, reserve } = await getJSON("calendar");
  // A reserved lesson fills a gap without letting tomorrow's release change today's link.
  let gap = 0,
    name;
  for (let i = 0; i <= latest; i++) {
    const dated = days[iso(i)];
    if (dated) gap = 0;
    const id = dated || reserve[gap++ % reserve.length];
    if (!/^[a-z0-9_-]+$/.test(id)) throw Error("Bad calendar");
    pics[i] = "/daily/" + id + ".webp";
    if (i === idx) name = id;
  }
  const lesson = await getJSON(name);
  if (!validLesson(lesson, name)) throw Error("Bad lesson");
  lessons[idx] = lesson;
  await picture(pics[idx]);
  start(idx);
  try {
    if (!localStorage.getItem("vb.daily.gameTour.1")) {
      guide();
      localStorage.setItem("vb.daily.gameTour.1", "1");
    }
  } catch {}
  function rollover() {
    if (
      todayIndex() !== latest &&
      mode === "start" &&
      !opening &&
      !$("modal").open &&
      !selected
    )
      location.reload();
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) rollover();
  });
  setInterval(rollover, 30000);
}
init().catch(() => {
  $("main").innerHTML =
    '<div class="panel"><p>Dərs açılmadı. İnternet bağlantını yoxla.</p>' +
    btn("reload", "Yenidən sına") +
    "</div>";
  click("reload", () => location.reload());
});
