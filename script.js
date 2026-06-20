const canvas = document.getElementById("c");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let angle = 0;
const NUM_STEPS = 80;
const SCALE = 12;
const TEXT = "Malak,Ahmed";

function heartX(t) {
  return 16 * Math.pow(Math.sin(t), 3);
}

function heartY(t) {
  return 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  ctx.fillStyle = "red";
  ctx.font = "bold 12px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let i = 0; i < NUM_STEPS; i++) {
    let t = (i / NUM_STEPS) * Math.PI * 2;

    let x = heartX(t) * SCALE + cx;
    let y = -heartY(t) * SCALE + cy;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.fillText(TEXT, 0, 0);
    ctx.restore();
  }

  angle += 0.02;
  requestAnimationFrame(draw);
}

draw();