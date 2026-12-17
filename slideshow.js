/* Shared slideshow + enlarge (lightbox) for graphic / spatial / visual arts.
   Each page defines:  var slides = ["images/xxx/01.jpg", ...];  before loading this file. */
(function () {
  var slides = window.slides || [];
  if (!slides.length) return;

  var i = 0;
  var slide = document.getElementById("slide");
  var counter = document.getElementById("counter");
  var stage = slide.parentNode;

  /* ---------- lightbox (built here so pages stay simple) ---------- */
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "enlarged image");
  box.hidden = true;
  box.innerHTML =
    '<button type="button" class="lb-close" aria-label="close">&times;</button>' +
    '<button type="button" class="arrow lb-prev" aria-label="previous image"><img src="images/arrow-left.png" alt=""></button>' +
    '<div class="lb-stage"><img class="lb-img" src="" alt=""></div>' +
    '<button type="button" class="arrow lb-next" aria-label="next image"><img src="images/arrow-right.png" alt=""></button>' +
    '<div class="lb-counter"></div>';
  document.body.appendChild(box);

  var lbImg = box.querySelector(".lb-img");
  var lbCounter = box.querySelector(".lb-counter");

  function wrap(n) { return (n + slides.length) % slides.length; }

  function render() {
    var alt = "image " + (i + 1) + " of " + slides.length;
    slide.src = slides[i];
    slide.alt = alt;
    counter.textContent = (i + 1) + " / " + slides.length;
    lbImg.src = slides[i];
    lbImg.alt = alt;
    lbCounter.textContent = (i + 1) + " / " + slides.length;
  }

  function show(n) { i = wrap(n); render(); }

  function openBox() {
    box.hidden = false;
    document.body.classList.add("lb-open");
    box.querySelector(".lb-close").focus();
  }

  function closeBox() {
    box.hidden = true;
    document.body.classList.remove("lb-open");
  }

  /* ---------- page slideshow controls ---------- */
  document.getElementById("prev").addEventListener("click", function () { show(i - 1); });
  document.getElementById("next").addEventListener("click", function () { show(i + 1); });
  slide.addEventListener("click", openBox);

  /* ---------- lightbox controls ---------- */
  box.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(i - 1); });
  box.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(i + 1); });
  box.querySelector(".lb-close").addEventListener("click", closeBox);
  // clicking the dark background closes it; clicking the image itself does not
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("lb-stage")) closeBox();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
    if (e.key === "Escape" && !box.hidden) closeBox();
  });

  /* ---------- swipe on phones (page + lightbox) ---------- */
  function swipe(el) {
    var startX = null;
    el.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) show(dx > 0 ? i - 1 : i + 1);
      startX = null;
    });
  }
  swipe(slide);
  swipe(lbImg);

  show(0);
})();
