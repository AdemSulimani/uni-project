/**
 * Uni Project — main script
 */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("demo-btn");
  const output = document.getElementById("demo-output");

  if (!button || !output) return;

  let clicks = 0;
  button.addEventListener("click", () => {
    clicks += 1;
    output.textContent = `Button clicked ${clicks} time${clicks === 1 ? "" : "s"}.`;
  });
});
