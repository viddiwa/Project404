(function () {
  var slides = document.querySelectorAll(".slide");
  var dots = document.querySelectorAll(".dot");
  var nextBtn = document.getElementById("next");
  var current = 0;

  function show(index) {
    current = index;
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === index); });
    dots.forEach(function (d, i) { d.classList.toggle("is-active", i === index); });
    nextBtn.textContent = index === slides.length - 1 ? "เริ่มต้นใช้งาน" : "ถัดไป";
  }

  nextBtn.addEventListener("click", function () {
    if (current < slides.length - 1) {
      show(current + 1);
    } else {
      // ไปที่หน้า Dashboard ของ Pawpulse
      window.location.href = "index.html";
    }
  });

  // Swipe left/right on touch screens
  var startX = null;
  document.querySelector(".sheet").addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });
  document.querySelector(".sheet").addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (dx < -50 && current < slides.length - 1) show(current + 1);
    if (dx > 50 && current > 0) show(current - 1);
    startX = null;
  }, { passive: true });
})();
