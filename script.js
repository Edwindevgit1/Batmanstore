  document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    toggleBtn.addEventListener("click", function () {
      // Only toggle if screen is smaller than md (768px)
      if (window.innerWidth < 768) {
        mobileMenu.classList.toggle("hidden");
      }
    });
  });
