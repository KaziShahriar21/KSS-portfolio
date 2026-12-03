"use strict";

/**
 * Contact page behaviour:
 * 1. Replaces the plain contact links in the HTML with styled cards.
 *    (If JavaScript fails, the plain links remain visible.)
 * 2. Turns the contact form into a pre-filled email in the visitor's mail app.
 */
document.addEventListener("DOMContentLoaded", () => {
  const config = window.PORTFOLIO_CONFIG || {};
  const methods = document.getElementById("contact-methods");
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  /* ---------- Contact method cards ---------- */
  if (methods) {
    const links = [];

    if (config.email) {
      links.push(`
        <a class="contact-method" href="mailto:${escapeHtml(config.email)}">
          <span>Email</span>
          <strong>${escapeHtml(config.email)} ↗</strong>
        </a>
      `);
    }

    if (config.linkedin && /^https:\/\/(www\.)?linkedin\.com\//i.test(config.linkedin)) {
      links.push(`
        <a class="contact-method" href="${escapeHtml(config.linkedin)}" target="_blank" rel="noopener noreferrer">
          <span>LinkedIn</span>
          <strong>View profile ↗</strong>
        </a>
      `);
    }

    if (config.github && /^https:\/\/(www\.)?github\.com\//i.test(config.github)) {
      links.push(`
        <a class="contact-method" href="${escapeHtml(config.github)}" target="_blank" rel="noopener noreferrer">
          <span>GitHub</span>
          <strong>View repositories ↗</strong>
        </a>
      `);
    }

    // Only replace the HTML fallback links if there is something to show
    if (links.length) {
      methods.innerHTML = links.join("");
    }
  }

  /* ---------- Contact form → email ---------- */
  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!config.email) {
        // Developer-facing: only appears if site-config.js is missing the email
        console.error("Contact form: no email address set in js/site-config.js");
        feedback.textContent = "Sorry, the form isn't available right now. Please use the links on this page instead.";
        return;
      }

      const data = new FormData(form);
      const subject = encodeURIComponent(String(data.get("subject") || "Portfolio enquiry"));
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\n` +
        `Email: ${data.get("email")}\n\n` +
        `${data.get("message")}`
      );

      window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;

      feedback.textContent =
        `Your email app should open with the message ready to send. ` +
        `If nothing opened, you can email me directly at ${config.email}.`;
    });
  }
});

/** Escapes text before inserting it into HTML, preventing broken markup or injected code. */
function escapeHtml(value) {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value).replace(/[&<>"']/g, (char) => replacements[char]);
}