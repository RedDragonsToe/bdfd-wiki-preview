(function () {
  "use strict";

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);
  }

  function highlightSyntax(code) {
    const syntax = code.textContent.trim();
    const match = syntax.match(/^(\$[A-Za-z0-9]+)(\[.*\])$/s);
    if (!match) return;

    let bracketContent = match[2];
    bracketContent = bracketContent.replace(
      /\([^;\]]*\)/g,
      (optional) => `<span class="bdfd-syntax-optional">${esc(optional)}</span>`
    );
    bracketContent = bracketContent.replace(
      /\[|\]/g,
      (bracket) => `<span class="bdfd-syntax-brackets">${bracket}</span>`
    );

    code.innerHTML =
      `<span class="bdfd-syntax-function">${esc(match[1])}</span>` +
      bracketContent;
  }

  function init() {
    document.querySelectorAll("pre code").forEach((code) => {
      const syntax = code.textContent.trim();
      if (!syntax.startsWith("$") || !syntax.includes("[") || code.dataset.bdfdSyntaxReady) return;
      code.dataset.bdfdSyntaxReady = "true";

      const pre = code.closest("pre");
      if (!pre) return;

      let previous = pre.previousElementSibling;
      if (previous?.matches("h2") && /^Syntax$/.test(previous.textContent.trim())) {
        previous.classList.add("bdfd-syntax-heading");
      }

      pre.classList.add("bdfd-syntax-code");
      highlightSyntax(code);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
