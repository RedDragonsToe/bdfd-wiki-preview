(function () {
  "use strict";

  function init() {
    document.querySelectorAll("pre code").forEach((code) => {
      if (code.querySelector(".code-container")) return;
      const textBeforeCleanup = code.textContent.trim();
      if (/^1(?=\$)/.test(textBeforeCleanup)) {
        const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
        const firstText = walker.nextNode();
        if (firstText) firstText.nodeValue = firstText.nodeValue.replace(/^1/, "");
      }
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
      const highlighted = code.innerHTML;
      code.innerHTML =
        '<div class="code-container">' +
          '<div class="line-numbers"><div class="line-number" data-line-number="1">1</div></div>' +
          '<div class="code-content"><div class="code-line">' + highlighted + '</div></div>' +
        '</div>';
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.setTimeout(init, 100));
  } else {
    window.setTimeout(init, 100);
  }
})();
