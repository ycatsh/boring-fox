"use strict";

function tick() {
  $("#clock").textContent = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

$("#greeting").textContent = CONFIG.greeting;
tick();
setInterval(tick, 1000);
