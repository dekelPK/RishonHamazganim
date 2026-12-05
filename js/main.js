(function () {
  var B = window.BUSINESS, $ = function (i) { return document.getElementById(i); };
  var tel = "tel:+" + B.phoneIntl;
  var wa = function (t) { return "https://wa.me/" + B.phoneIntl + (t ? "?text=" + encodeURIComponent(t) : ""); };
  document.querySelectorAll("[data-phone]").forEach(function (e) { e.textContent = B.phoneDisplay; });
  document.querySelectorAll("[data-call]").forEach(function (e) { e.href = tel; });
  var en = function () { return localStorage.getItem("lang") === "en"; };
  function links() {
    document.querySelectorAll("[data-wa]").forEach(function (e) {
      e.href = wa(en() ? "Hello, I'd like information about Rishon HaMazganim's services" : "שלום, אשמח לקבל מידע משירות " + B.name); e.target = "_blank"; e.rel = "noopener";
    });
  }
  links();
  document.addEventListener("langchange", function () { links(); if (window.__calc) window.__calc(); });
  if ($("yr")) $("yr").textContent = new Date().getFullYear();

  // active nav link on inner pages
  var here = location.pathname.split("/").pop();
  document.querySelectorAll(".nav a").forEach(function (a) { if (here && a.getAttribute("href") === here) a.classList.add("active"); });

  // mobile nav
  var nav = $("nav"), burger = $("burger");
  burger.addEventListener("click", function () { burger.setAttribute("aria-expanded", nav.classList.toggle("open")); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });

  // dark mode
  var root = document.documentElement, tb = $("theme");
  function paint() { tb.textContent = root.dataset.theme === "dark" ? "☀️" : "🌙"; }
  paint();
  tb.addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme); paint();
  });

  // reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: .12 });
    els.forEach(function (e) { io.observe(e); });
  } else els.forEach(function (e) { e.classList.add("in"); });

  // snowflakes in hero
  var fl = $("flakes");
  if (fl && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (var i = 0; i < 14; i++) {
      var s = document.createElement("span");
      s.textContent = "❄";
      s.style.cssText = "right:" + Math.random() * 100 + "%;font-size:" + (10 + Math.random() * 18) + "px;animation-duration:" + (8 + Math.random() * 10) + "s;animation-delay:-" + Math.random() * 12 + "s";
      fl.appendChild(s);
    }
  }

  // contact form -> WhatsApp
  var form = $("form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var t = en()
      ? "Hello, my name is " + f.name.value + "\nPhone: " + f.phone.value + "\nSubject: " + f.service.options[f.service.selectedIndex].text + (f.msg.value ? "\nDetails: " + f.msg.value : "")
      : "שלום, שמי " + f.name.value + "\nטלפון: " + f.phone.value + "\nנושא: " + f.service.value + (f.msg.value ? "\nפרטים: " + f.msg.value : "");
    window.open(wa(t), "_blank", "noopener");
  });

  // BTU calculator
  if ($("calcForm")) {
    var ids = ["area", "sun", "height", "floor", "ppl"];
    var calc = function () {
      var a = +$("area").value, ppl = Math.max(1, +$("ppl").value || 1);
      $("areaOut").textContent = a;
      var btu = a * 500 * $("sun").value * $("height").value * $("floor").value + Math.max(0, ppl - 2) * 600;
      btu = Math.round(btu / 100) * 100;
      var hp = btu / 9000, sizes = [1, 1.5, 2, 2.5, 3], pick = sizes.find(function (x) { return x >= hp - .05; });
      $("btu").textContent = btu.toLocaleString("he-IL");
      $("hp").textContent = pick || "3+";
      var msg = en()
        ? "Hello, I used the website calculator: " + a + " m², recommendation ~" + (pick || "3+") + " HP (" + btu + " BTU). I'd like a quote."
        : "שלום, השתמשתי במחשבון באתר: " + a + " מ״ר, המלצה ~" + (pick || "3+") + " כ״ס (" + btu + " BTU). אשמח להצעת מחיר.";
      $("calcWa").href = wa(msg);
    };
    ids.forEach(function (i) { $(i).addEventListener("input", calc); });
    window.__calc = calc;
    calc();
  }

  // before / after slider
  var ba = $("ba");
  if (ba) $("baRange").addEventListener("input", function (e) { ba.style.setProperty("--p", e.target.value + "%"); });
})();

// ===== תפריט נגישות =====
(function () {
  var opts = [
    ["a11y-contrast", "ניגודיות גבוהה"], ["a11y-links", "הדגשת קישורים"],
    ["a11y-font", "גופן קריא"], ["a11y-stop", "עצירת אנימציות"], ["a11y-cursor", "סמן עכבר גדול"]
  ];
  var root = document.documentElement, KEY = "a11y";
  var st = JSON.parse(localStorage.getItem(KEY) || '{"f":0,"on":[]}');
  function apply() {
    root.classList.remove("a11y-f1", "a11y-f2", "a11y-f3");
    if (st.f) root.classList.add("a11y-f" + st.f);
    opts.forEach(function (o) { root.classList.toggle(o[0], st.on.indexOf(o[0]) > -1); });
    localStorage.setItem(KEY, JSON.stringify(st));
    panel.querySelectorAll("[data-k]").forEach(function (b) { b.setAttribute("aria-pressed", st.on.indexOf(b.dataset.k) > -1); });
  }
  var btn = document.createElement("button");
  btn.className = "a11y-btn"; btn.setAttribute("aria-label", "תפריט נגישות"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "a11yPanel"); btn.textContent = "♿";
  var panel = document.createElement("div");
  panel.className = "a11y-panel"; panel.id = "a11yPanel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "תפריט נגישות");
  panel.innerHTML = '<h2>♿ נגישות</h2><div class="a11y-row"><button id="fPlus">הגדלת טקסט A+</button><button id="fMinus">הקטנת טקסט A−</button></div>' +
    opts.map(function (o) { return '<button data-k="' + o[0] + '" aria-pressed="false">' + o[1] + "</button>"; }).join("") +
    '<button id="aReset">איפוס הגדרות</button><a href="accessibility.html">הצהרת נגישות</a>';
  document.body.appendChild(panel); document.body.appendChild(btn);
  btn.addEventListener("click", function () { btn.setAttribute("aria-expanded", panel.classList.toggle("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { panel.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); } });
  panel.addEventListener("click", function (e) {
    var t = e.target, k = t.dataset && t.dataset.k;
    if (k) { var i = st.on.indexOf(k); i > -1 ? st.on.splice(i, 1) : st.on.push(k); }
    else if (t.id === "fPlus") st.f = Math.min(3, st.f + 1);
    else if (t.id === "fMinus") st.f = Math.max(0, st.f - 1);
    else if (t.id === "aReset") st = { f: 0, on: [] };
    else return;
    apply();
  });
  apply();
})();
