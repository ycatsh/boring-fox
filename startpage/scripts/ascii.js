"use strict";

for (const pre of document.querySelectorAll("[data-art]")) {
  pre.textContent = (CONFIG.art[pre.dataset.art] ?? "").replace(/^\n|\s+$/g, "");
}
