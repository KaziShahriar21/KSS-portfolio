"use strict";

/** Shared site behaviour. Keep page-specific logic in its own module. */
const PortfolioApp = {
  /**
   * Normalises a path or filename to a bare page name so that
   * "about.html", "/about", "/about/" and "about" all match.
   * The site root ("/") is treated as "index".
   */
  getPageName(path) {
    const lastSegment = path.replace(/\/+$/, "").split("/").pop() || "index";
    return lastSegment.replace(/\.html$/, "");
  },

  initializeNavigation() {
    const menuButton = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-navigation");

    if (menuButton && navigation) {
      const isMenuOpen = () => navigation.classList.contains("open");

      const setMenuOpen = (isOpen) => {
        navigation.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      };

      // Open or close the menu with the ☰ button
      menuButton.addEventListener("click", () => {
        setMenuOpen(!isMenuOpen());
      });

      // Close the menu when tapping or clicking anywhere outside it
      document.addEventListener("click", (event) => {
        const clickedInsideMenu = navigation.contains(event.target);
        const clickedMenuButton = menuButton.contains(event.target);

        if (isMenuOpen() && !clickedInsideMenu && !clickedMenuButton) {
          setMenuOpen(false);
        }
      });

      // Close the menu with the Escape key and return focus to the button
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isMenuOpen()) {
          setMenuOpen(false);
          menuButton.focus();
        }
      });
    }

    // Highlight the current page in the navigation
    const currentPage = this.getPageName(window.location.pathname);

    document.querySelectorAll(".main-navigation a[data-page]").forEach((link) => {
      if (this.getPageName(link.dataset.page) === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  },

  initializeFooter() {
    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  },

  initialize() {
    this.initializeNavigation();
    this.initializeFooter();
  }
};

document.addEventListener("DOMContentLoaded", () => PortfolioApp.initialize());