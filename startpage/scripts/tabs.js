"use strict";

const panels = [...document.querySelectorAll(".panel")];
const tabs = panels.map((_, i) => el("button", { className: "tab", textContent: i + 1, onclick: () => showTab(i) }));

function showTab(index) {
  panels.forEach((panel, i) => {
    panel.hidden = i !== index;
    tabs[i].classList.toggle("active", i === index);
  });
}

$(".tabs").append(...tabs);
showTab(0);
