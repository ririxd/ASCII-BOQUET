import './style.css';

const canvas = document.querySelector('#name-animation');
const ctx = canvas.getContext('2d');
const nameParts = [
  { element: document.querySelector('.first-name'), start: 450, duration: 1500, color: '#211c19' },
  { element: document.querySelector('.last-name'), start: 1950, duration: 1750, color: '#f05b43' }
];
const loopDuration = 6500;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let width = 0;
let height = 0;
let dpr = 1;
let start = performance.now();

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawNamePart(part, elapsed) {
  const progress = Math.min(1, Math.max(0, (elapsed - part.start) / part.duration));
  if (progress <= 0) return;

  const bounds = part.element.getBoundingClientRect();
  const style = window.getComputedStyle(part.element);
  const fontSize = parseFloat(style.fontSize);

  ctx.save();
  ctx.font = `${style.fontStyle} ${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const textWidth = ctx.measureText(part.element.textContent.trim()).width;
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const scaleX = bounds.width / textWidth;

  ctx.translate(centerX, centerY);
  ctx.scale(scaleX, 1);
  ctx.beginPath();
  ctx.rect(-textWidth / 2 - 8, -fontSize, textWidth * progress + 16, fontSize * 2);
  ctx.clip();
  ctx.fillStyle = part.color;
  ctx.strokeStyle = part.color;
  ctx.lineWidth = Math.max(1, fontSize * 0.012);
  ctx.shadowColor = part.color;
  ctx.shadowBlur = part.color === '#211c19' ? 0 : 8;
  ctx.fillText(part.element.textContent.trim(), 0, 0);
  ctx.strokeText(part.element.textContent.trim(), 0, 0);
  ctx.restore();

  if (progress < 1) {
    const headX = bounds.left + bounds.width * progress;
    const headY = centerY;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ff715b';
    ctx.shadowColor = '#f05b43';
    ctx.shadowBlur = 20;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(headX - 44, headY);
    ctx.lineTo(headX, headY);
    ctx.stroke();
    ctx.fillStyle = '#fffdf8';
    ctx.shadowBlur = 26;
    ctx.beginPath();
    ctx.arc(headX, headY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function animate(time) {
  ctx.clearRect(0, 0, width, height);
  const elapsed = reducedMotion ? loopDuration : (time - start) % loopDuration;

  nameParts.forEach(part => drawNamePart(part, elapsed));
  if (!reducedMotion) requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
requestAnimationFrame(animate);
