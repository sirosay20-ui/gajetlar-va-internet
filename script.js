// Test savollari: ["savol", [javoblar], toʻgʻri javob raqami (0 dan boshlanadi)]
const Q = [
  [
    "Gadjet nima?",
    [
      "Kundalik ishni yengillashtiradigan kichik elektron qurilma",
      "Faqat katta stol kompyuteri",
      "Internet tarmogʻi",
      "Dastur nomi",
    ],
    0,
  ],
  [
    "Smartfonning foydali tomoni qaysi?",
    [
      "Koʻzni charchatishi",
      "Xarita, tarjimon va kalkulyatorni bir joyda berishi",
      "Uyquni buzishi",
      "Vaqtni oʻgʻirlashi",
    ],
    1,
  ],
  [
    "Firibgarlikdan himoyalanish uchun nima qilish kerak?",
    [
      "Notanish havolalarga kirmaslik va SMS kodlarni hech kimga bermaslik",
      "Parolni doʻstlarga aytib qoʻyish",
      "Hamma havolani bosib koʻrish",
      "Kartani rasmga olib yuborish",
    ],
    0,
  ],
  [
    "20-20-20 qoidasi nima?",
    [
      "20 daqiqa oʻyin, 20 daqiqa dars, 20 daqiqa dam",
      "Har 20 daqiqada 20 soniya taxminan 6 metr uzoqqa qarash",
      "20 ta xabar yozish",
      "Kuniga 20 daqiqa telefon ishlatish",
    ],
    1,
  ],
  [
    "Uxlashdan oldin telefondan foydalanish nimaga zarar qiladi?",
    ["Uyqu sifatiga", "Oyoq mushaklariga", "Eshitishga", "Hech narsaga"],
    0,
  ],
  [
    "Quyidagilardan qaysi biri gadjet emas?",
    ["Smartfon", "Planshet", "Smart soat", "Oddiy yogʻoch stol"],
    3,
  ],
  [
    "Telefon yoki planshetga uzoq past qarab oʻtirish nimaga olib keladi?",
    [
      "Boʻyin va bel ogʻrigʻiga",
      "Boʻyning oʻsishiga",
      "Eshitish yaxshilanishiga",
      "Hech narsaga",
    ],
    0,
  ],
  [
    "Qaysi parol eng kuchli?",
    ["12345678", "parol", "Mening-ismim", "T7#kd9!Lp2vQ"],
    3,
  ],
  [
    "Smart soat nima qila oladi?",
    [
      "Faqat vaqtni koʻrsatadi",
      "Yurak urishi va qadamni hisoblaydi, xabarlarni koʻrsatadi",
      "Faqat rasm chizadi",
      "Faqat musiqa chaladi",
    ],
    1,
  ],
  [
    "Naushnikda baland ovozda uzoq tinglash nimaga zarar qiladi?",
    ["Koʻrishga", "Tishga", "Eshitishga", "Oyoqqa"],
    2,
  ],
];
let q = 0,
  score = 0,
  done = false;
const box = document.getElementById("quiz");

function render() {
  if (q >= Q.length) {
    const p = Math.round((score / Q.length) * 100);
    const msg =
      p >= 80
        ? "Ajoyib natija! Siz internet va gadjetlarni yaxshi bilasiz."
        : p >= 50
          ? "Yaxshi! Maʼlumotlarni yana bir oʻqib chiqsangiz, yanada yaxshi boʻladi."
          : "Sahifani qayta oʻqib chiqing va testni yana urinib koʻring.";
    box.innerHTML = `<div class="text-center py-4"><p class="mute">Sizning natijangiz</p><p class="disp text-5xl font-bold mt-2">${score} / ${Q.length}</p><p class="mt-4 text-lg">${msg}</p><div class="mt-6 flex gap-3 justify-center flex-wrap"><button class="btn" onclick="q=0;score=0;render()">Testni qayta boshlash</button><a class="ghost" href="#internet">Maʼlumotga qaytish</a></div></div>`;
    return;
  }
  const [t, o, c] = Q[q];
  done = false;
  box.innerHTML = `<div class="h-1.5 rounded-full" style="background:var(--line)"><div class="prog h-full rounded-full" style="background:var(--a1);width:${(q / Q.length) * 100}%;--from:${(Math.max(q - 1, 0) / Q.length) * 100}%"></div></div>
  <p class="mute mt-4">Savol ${q + 1} / ${Q.length}</p>
  <h3 class="text-xl font-semibold mt-1">${t}</h3>
  <div>${o.map((x, k) => `<button class="opt" data-k="${k}">${x}</button>`).join("")}</div>
  <div id="fb" class="mt-4 min-h-[1.5rem] font-semibold" aria-live="polite"></div>
  <div class="mt-4"><button id="nq" class="btn" disabled>${q === Q.length - 1 ? "Natijani koʻrish" : "Keyingi savol"}</button></div>`;
  box.querySelectorAll(".opt").forEach(
    (b) =>
      (b.onclick = () => {
        if (done) return;
        done = true;
        const k = +b.dataset.k;
        box.querySelectorAll(".opt").forEach((x) => {
          x.disabled = true;
          if (+x.dataset.k === c) x.classList.add("right");
        });
        const fb = document.getElementById("fb");
        if (k === c) {
          score++;
          fb.textContent = "Toʻgʻri!";
          fb.style.color = "var(--good)";
        } else {
          b.classList.add("wrong");
          fb.textContent = "Notoʻgʻri. Toʻgʻri javob belgilandi.";
          fb.style.color = "var(--bad)";
        }
        document.getElementById("nq").disabled = false;
      }),
  );
  document.getElementById("nq").onclick = () => {
    q++;
    render();
  };
}
render();

// Aylantirganda bloklar navbat bilan paydo boʻladi
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (list) =>
      list.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
        // animatsiya tugagach kechikish olib tashlanadi (hover sekinlashmasin)
        setTimeout(() => (e.target.style.transitionDelay = ""), 1000);
      }),
    { threshold: 0.12 },
  );
  document
    .querySelectorAll("main section:not(.p1) :is(.h2, .card, .tl > div)")
    .forEach((el) => {
      const i = [...el.parentElement.children].indexOf(el);
      el.style.transitionDelay = (i % 3) * 0.1 + "s";
      el.classList.add("rv");
      io.observe(el);
    });
}

// Yuqoridagi progress chizigʻi va faol menyu
const links = [...document.querySelectorAll("nav a")];
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("bar").style.transform =
    `scaleX(${max > 0 ? scrollY / max : 0})`;
  let cur;
  links.forEach((a) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t.getBoundingClientRect().top < innerHeight * 0.4) cur = a;
  });
  links.forEach((a) => a.classList.toggle("on", a === cur));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();