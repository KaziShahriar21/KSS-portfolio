"use strict";

/**
 * Renders projects from PORTFOLIO_PROJECTS (js/projects-data.js) into:
 *  - #project-list      (projects.html)  full cards, in data order
 *  - #featured-project  (index.html)     the project marked featured: true
 *  - #resume-projects   (resume.html)    projects that have a "resume" entry
 *
 * All text is inserted with textContent, so project data can never
 * inject HTML into the page.
 */
(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];

  /* ---------- Small DOM helpers ---------- */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /** Creates an element whose `backticked` words become <code> elements. */
  function richText(tag, className, text) {
    const node = el(tag, className);
    String(text).split("`").forEach((part, index) => {
      if (!part) return;
      node.append(index % 2 === 1 ? el("code", "", part) : document.createTextNode(part));
    });
    return node;
  }

  function arrow(symbol) {
    const span = el("span", "", symbol);
    span.setAttribute("aria-hidden", "true");
    return span;
  }

  function techList(items = []) {
    const list = el("ul", "tech-list");
    list.setAttribute("aria-label", "Technologies used");
    items.forEach((item) => list.append(el("li", "", item)));
    return list;
  }

  function linkRow(links = []) {
    const row = el("div", "project-links");
    links.forEach((link) => {
      const a = el("a", "text-link", `${link.label} `);
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.append(arrow("↗"));
      row.append(a);
    });
    return row;
  }

  function projectMeta(project) {
    const meta = el("div", "project-meta");
    meta.append(el("span", "project-type", project.type));
    if (project.context) meta.append(el("span", "project-status", project.context));
    return meta;
  }

  /* ---------- Decorative previews ---------- */
  function terminalBody(lines = []) {
    const body = el("div", "terminal-body");

    lines.forEach((line) => {
      const p = el("p", line.style ? `terminal-${line.style}` : "");

      if (line.command) {
        p.append(el("span", "terminal-prompt", "$"), document.createTextNode(` ${line.command}`));
      } else if (line.parts) {
        line.parts.forEach((part) => {
          p.append(
            typeof part === "string"
              ? document.createTextNode(part)
              : el("span", `terminal-${part.style}`, part.text)
          );
        });
      } else {
        p.textContent = line.text;
      }

      body.append(p);
    });

    return body;
  }

  function chatBody(messages = []) {
    const body = el("div", "mini-chat");

    messages.forEach((message) => {
      const isUser = message.role === "user";
      body.append(
        el("span", isUser ? "mini-chat-label user-label" : "mini-chat-label", isUser ? "QUESTION" : "ASSISTANT"),
        el("p", isUser ? "mini-question" : "", message.text)
      );
    });

    return body;
  }

  function visualBody(visual) {
    return visual.type === "chat" ? chatBody(visual.messages) : terminalBody(visual.lines);
  }

  /* ---------- Projects page ---------- */
  function compactCard(project) {
    const card = el("article", "surface-card project-compact");
    card.append(
      projectMeta(project),
      el("h2", "", project.title),
      richText("p", "", project.summary),
      techList(project.tech)
    );
    if (project.links?.length) card.append(linkRow(project.links));
    return card;
  }

  function projectCard(project) {
    if (!project.visual) return compactCard(project);

    const card = el("article", "project-detail-card");

    // Left: decorative preview
    const visual = el("div", "project-detail-visual");
    visual.setAttribute("aria-hidden", "true");
    const browser = el("div", "mini-browser");
    const bar = el("div", "mini-browser-bar");
    bar.append(el("i"), el("i"), el("i"), el("span", "", project.visual.title));
    browser.append(bar, visualBody(project.visual));
    visual.append(browser);

    // Right: details
    const copy = el("div", "project-detail-copy");
    copy.append(projectMeta(project), el("h2", "", project.title));
    if (project.intro) copy.append(el("p", "project-summary", project.intro));
    (project.sections || []).forEach((section) => {
      copy.append(el("h3", "", section.heading), richText("p", "", section.body));
    });
    copy.append(techList(project.tech));
    if (project.links?.length) copy.append(linkRow(project.links));

    card.append(visual, copy);
    return card;
  }

  /* ---------- Homepage featured project ---------- */
  function featuredCard(project) {
    const card = el("article", "featured-project");

    const visual = el("div", "project-visual");
    visual.setAttribute("aria-hidden", "true");
    if (project.visual) {
      const win = el("div", "project-window");
      const top = el("div", "window-top");
      top.append(el("span"), el("span"), el("span"), el("b", "", project.visual.title));
      win.append(top, visualBody(project.visual));
      visual.append(win);
    }
    visual.append(el("span", "project-orbit orbit-one"), el("span", "project-orbit orbit-two"));

    const info = el("div", "project-info");
    const more = el("a", "text-link", "Explore project details ");
    more.href = "projects.html";
    more.append(arrow("↗"));
    info.append(
      el("span", "project-type", project.type),
      el("h3", "", project.title),
      richText("p", "", project.summary),
      techList(project.tech),
      more
    );

    card.append(visual, info);
    return card;
  }

  /* ---------- Résumé page ---------- */
  function renderResumeEntries(container) {
    projects
      .filter((project) => project.resume)
      .forEach((project, index) => {
        const entry = el("div", index === 0 ? "resume-entry" : "resume-entry resume-entry-spaced");
        const left = el("div");
        left.append(el("h4", "", project.title), el("p", "", project.context || project.type));
        entry.append(left, el("span", "", project.resume.label));

        const list = el("ul");
        project.resume.bullets.forEach((bullet) => list.append(richText("li", "", bullet)));

        container.append(entry, list);
      });
  }

  /* ---------- Render wherever a container exists ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("project-list");
    if (list) projects.forEach((project) => list.append(projectCard(project)));

    const featured = document.getElementById("featured-project");
    const featuredProject = projects.find((project) => project.featured) || projects[0];
    if (featured && featuredProject) featured.append(featuredCard(featuredProject));

    const resume = document.getElementById("resume-projects");
    if (resume) renderResumeEntries(resume);
  });
})();