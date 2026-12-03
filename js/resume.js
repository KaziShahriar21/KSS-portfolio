"use strict";

/**
 * Resume page behaviour:
 * Opens the browser's print dialog, where visitors can print the
 * resume or choose "Save as PDF" as the destination.
 * Print-specific layout lives in the @media print block in components.css.
 */
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("print-resume");

  if (button) {
    button.addEventListener("click", () => window.print());
  }
});