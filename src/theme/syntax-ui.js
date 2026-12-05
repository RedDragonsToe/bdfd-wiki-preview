(function () {
  "use strict";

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
      const highlighted = code.innerHTML;
      code.innerHTML =
        '<div class="code-container">' +
          '<div class="line-numbers"><div class="line-number" data-line-number="1">1</div></div>' +
          '<div class="code-content"><div class="code-line">' + highlighted + '</div></div>' +
        '</div>';
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
