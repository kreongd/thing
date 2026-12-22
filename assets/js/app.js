(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("geode-theme");
  root.dataset.theme = savedTheme || "dark";

  const themeButton = document.querySelector("[data-theme-toggle]");
  function renderThemeIcon() {
    if (!themeButton) return;
    themeButton.textContent = root.dataset.theme === "dark" ? "☀" : "☾";
    themeButton.setAttribute("aria-label", root.dataset.theme === "dark" ? "Use light theme" : "Use dark theme");
  }
  renderThemeIcon();
  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("geode-theme", root.dataset.theme);
    renderThemeIcon();
  });

  const menuButton = document.querySelector("[data-menu]");
  const sidebar = document.querySelector(".sidebar");
  menuButton?.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".copy-button").forEach(button => {
    button.addEventListener("click", async () => {
      const code = button.nextElementSibling?.textContent || "";
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copied";
        setTimeout(() => button.textContent = "Copy", 1500);
      } catch {
        button.textContent = "Select";
      }
    });
  });

  const toc = document.querySelector(".toc");
  if (toc) {
    const headings = [...document.querySelectorAll(".content h2[id], .content h3[id]")];
    toc.innerHTML = '<div class="toc-title">On this page</div>' + headings.map(h =>
      `<a href="#${h.id}" data-level="${h.tagName}" ${h.tagName === "H3" ? 'style="padding-left:24px"' : ""}>${h.textContent}</a>`
    ).join("");
    const links = [...toc.querySelectorAll("a")];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-15% 0px -75%" });
    headings.forEach(h => observer.observe(h));
  }

  const searchInput = document.querySelector("[data-search]");
  const searchResults = document.querySelector("[data-search-results]");
  const base = document.body.dataset.base || ".";
  const pages = [
    { title: "Overview", url: "index.html", text: "What is Geode SDK mod compatibility mods installer bindings loader" },
    { title: "Getting Started", url: "getting-started.html", text: "Installation CMake Clang Git Ninja Visual Studio VS Code geode new geode build" },
    { title: "Core Concepts", url: "concepts.html", text: "modify hooking original function mod.json settings resources Loader Mod typeinfo_cast" },
    { title: "Tutorials & Cookbook", url: "tutorials.html", text: "Hello world MenuLayer popup custom UI settings nodes Cocos2d C++ patterns" },
    { title: "Reference", url: "reference.html", text: "docs handbook bindings NodeIDs index publish migration gd.h MinHook" },
    { title: "Cheatsheet", url: "cheatsheet.html", text: "macros modify patterns build debug commands helpers functions classes" }
  ];
  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c]));
  }
  function search(query) {
    query = query.trim().toLowerCase();
    if (!query) {
      searchResults.classList.remove("open");
      return;
    }
    const terms = query.split(/\s+/);
    const matches = pages.filter(page => terms.every(term => (page.title + " " + page.text).toLowerCase().includes(term)));
    searchResults.innerHTML = matches.length
      ? matches.map(page => `<a class="result" href="${base}/${page.url}"><strong>${escapeHtml(page.title)}</strong><span>${escapeHtml(page.text.slice(0, 90))}</span></a>`).join("")
      : '<div class="no-results">No matching pages</div>';
    searchResults.classList.add("open");
  }
  searchInput?.addEventListener("input", event => search(event.target.value));
  searchInput?.addEventListener("keydown", event => {
    if (event.key === "Escape") searchResults.classList.remove("open");
  });
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput?.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) searchResults?.classList.remove("open");
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      if (sidebar?.classList.contains("open")) sidebar.classList.remove("open");
    });
  });
})();
