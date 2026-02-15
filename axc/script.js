// Controls the hero animation - plays once on load only.

(function () {
  var hero = document.querySelector(".hero");

  if (!hero) return;

  // Run once on initial load
  window.addEventListener("load", function () {
    hero.classList.add("is-animated");
  });
})();
