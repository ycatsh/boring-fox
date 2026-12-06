"use strict";

function bookmarkGrid(page) {
  const folders = Object.entries(page).map(([name, links]) =>
    el("div", {},
      el("h2", { className: "folder", textContent: name }),
      el("ul", {}, ...Object.entries(links).map(([text, href]) => el("li", {}, el("a", { href, textContent: text })))),
    ),
  );
  return el("div", { className: "bookmarks grid" }, ...folders);
}

const [firstPage = {}, ...otherPages] = CONFIG.bookmarks;
$("#home .bookmarks").replaceWith(bookmarkGrid(firstPage));
for (const page of otherPages.reverse()) {
  $("#home").after(el("section", { className: "panel" }, bookmarkGrid(page)));
}
