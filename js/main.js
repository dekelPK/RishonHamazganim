(function () {
  var B = window.BUSINESS;
  var tel = "tel:+" + B.phoneIntl;
  var wa = function (t) { return "https://wa.me/" + B.phoneIntl + (t ? "?text=" + encodeURIComponent(t) : ""); };
  document.querySelectorAll("[data-phone]").forEach(function (e) { e.textContent = B.phoneDisplay; });
  document.querySelectorAll("[data-call]").forEach(function (e) { e.href = tel; });
  document.querySelectorAll("[data-wa]").forEach(function (e) {
    e.href = wa("שלום, אשמח לקבל מידע משירות " + B.name);
    e.target = "_blank"; e.rel = "noopener";
  });
  document.getElementById("yr").textContent = new Date().getFullYear();

  var nav = document.getElementById("nav");
  document.getElementById("burger").addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });

  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var t = "שלום, שמי " + f.name.value + "\nטלפון: " + f.phone.value + "\nנושא: " + f.service.value +
      (f.msg.value ? "\nפרטים: " + f.msg.value : "");
    window.open(wa(t), "_blank", "noopener");
  });
})();
