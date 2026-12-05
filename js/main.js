(function () {
  var B = window.BUSINESS, $ = function (i) { return document.getElementById(i); };
  var tel = "tel:+" + B.phoneIntl;
  var wa = function (t) { return "https://wa.me/" + B.phoneIntl + (t ? "?text=" + encodeURIComponent(t) : ""); };
  document.querySelectorAll("[data-phone]").forEach(function (e) { e.textContent = B.phoneDisplay; });
  document.querySelectorAll("[data-call]").forEach(function (e) { e.href = tel; });
  document.querySelectorAll("[data-wa]").forEach(function (e) {
    e.href = wa("שלום, אשמח לקבל מידע משירות " + B.name); e.target = "_blank"; e.rel = "noopener";
  });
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
    var t = "שלום, שמי " + f.name.value + "\nטלפון: " + f.phone.value + "\nנושא: " + f.service.value + (f.msg.value ? "\nפרטים: " + f.msg.value : "");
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
      var msg = "שלום, השתמשתי במחשבון באתר: " + a + " מ״ר, המלצה ~" + (pick || "3+") + " כ״ס (" + btu + " BTU). אשמח להצעת מחיר.";
      $("calcWa").href = wa(msg);
    };
    ids.forEach(function (i) { $(i).addEventListener("input", calc); });
    calc();
  }

  // before / after slider
  var ba = $("ba");
  if (ba) $("baRange").addEventListener("input", function (e) { ba.style.setProperty("--p", e.target.value + "%"); });
})();
