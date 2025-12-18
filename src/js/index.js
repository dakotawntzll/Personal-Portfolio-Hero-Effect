const stack = document.getElementById("stack");
const mouseHole = document.getElementById("mouseHole");

function updateMouseHole(e) {
  const rect = stack.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;

  const cx = Math.min(1, Math.max(0, x));
  const cy = Math.min(1, Math.max(0, y));

  mouseHole.setAttribute("cx", cx.toFixed(4));
  mouseHole.setAttribute("cy", cy.toFixed(4));
}

stack.addEventListener("pointermove", updateMouseHole);
stack.addEventListener("pointerdown", updateMouseHole);
stack.addEventListener("pointerenter", updateMouseHole);


