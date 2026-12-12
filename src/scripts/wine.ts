// "Pour a glass": slowly fills the viewport with red wine. The surface is a row of springs that
// slosh when the device tilts (phones) or the pointer moves (laptops). Loaded only on request.

const FILL_SECONDS = 24;
const DRAIN_SECONDS = 1.6;
const TENSION = 0.02; // pull of each column back to the level surface
const DAMPING = 0.02;
const SPREAD = 0.22; // how strongly a column drags its neighbours
const MAX_TILT = Math.tan((38 * Math.PI) / 180);

export function pourWine({ tilt, onDrained }: { tilt: boolean; onDrained: () => void }) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;z-index:50;pointer-events:none;mix-blend-mode:multiply';
  const drainButton = document.createElement('button');
  drainButton.type = 'button';
  drainButton.textContent = 'Drain the wine';
  drainButton.style.cssText =
    'position:fixed;left:50%;bottom:1.25rem;transform:translateX(-50%);z-index:51;padding:0.7em 1.4em;' +
    'border:2px solid #1a1a1a;border-radius:99px;background:#fafaf7;color:#1a1a1a;font:600 1rem/1 inherit;cursor:pointer';
  document.body.append(canvas, drainButton);
  drainButton.focus({ preventScroll: true });
  const ctx = canvas.getContext('2d')!;

  let width = 0;
  let height = 0;
  let count = 0;
  let step = 0;
  let offset = new Float32Array(0); // each column's displacement from the (tilted) level surface
  let speed = new Float32Array(0);
  let level = 0; // 0 = empty, 1 = the viewport is full
  let slope = 0; // current surface slope; positive is higher on the right
  let targetSlope = 0;
  let draining = false;
  let last = performance.now();
  let frame = 0;
  let pending = 0;
  const bubbles: { x: number; y: number; r: number; v: number }[] = [];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    count = Math.min(160, Math.max(24, Math.round(width / 8)));
    step = width / (count - 1);
    offset = new Float32Array(count);
    speed = new Float32Array(count);
  }

  const surfaceY = (i: number) => height * (1 - level) - offset[i]! - slope * (i * step - width / 2);

  function poke(x: number, force: number) {
    const i = Math.round(x / step);
    if (i >= 0 && i < count) speed[i]! += force;
  }

  function physics() {
    // When the tilt changes, the liquid keeps its shape for an instant, then swings to the new level.
    const change = (targetSlope - slope) * 0.12;
    slope += change;
    for (let i = 0; i < count; i++) {
      offset[i]! += change * (i * step - width / 2);
      speed[i]! += -TENSION * offset[i]! - DAMPING * speed[i]!;
      offset[i]! += speed[i]!;
    }
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < count; i++) {
        const left = offset[Math.max(i - 1, 0)]!;
        const right = offset[Math.min(i + 1, count - 1)]!;
        speed[i]! += SPREAD * (left + right - 2 * offset[i]!) * 0.5;
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    if (level <= 0) return;
    const fill = ctx.createLinearGradient(0, height * (1 - level), 0, height);
    fill.addColorStop(0, 'rgb(158, 24, 56)');
    fill.addColorStop(1, 'rgb(96, 10, 34)');

    // The stream from the top of the page while the glass is being poured.
    const streamX = width * 0.72;
    if (!draining && level < 1) {
      ctx.fillStyle = 'rgb(158, 24, 56)';
      const wobble = Math.sin(last / 90) * 1.5;
      ctx.fillRect(streamX - 5 + wobble, 0, 10, surfaceY(Math.round(streamX / step)) + 6);
    }

    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let i = 0; i < count; i++) ctx.lineTo(i * step, surfaceY(i));
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    // A lighter rim along the surface.
    ctx.beginPath();
    for (let i = 0; i < count; i++) ctx.lineTo(i * step, surfaceY(i) + 2);
    ctx.strokeStyle = 'rgba(255, 190, 200, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 200, 210, 0.35)';
    for (const b of bubbles) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (draining) level -= dt / DRAIN_SECONDS;
    else if (level < 1) level = Math.min(1, level + dt / FILL_SECONDS);
    if (draining && level <= 0) return cleanup();

    if (!draining && level < 1) {
      // The falling stream keeps the surface rippling where it lands.
      poke(width * 0.72, 1.2 + Math.random() * 1.6);
      if (Math.random() < 0.4) {
        bubbles.push({ x: width * 0.72 + (Math.random() - 0.5) * 60, y: height, r: 1.5 + Math.random() * 3, v: 40 + Math.random() * 60 });
      }
    }
    // Fixed 60-per-second physics steps, so the slosh is the same speed on every display.
    for (pending += dt; pending >= 1 / 60; pending -= 1 / 60) physics();
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i]!;
      b.y -= b.v * dt;
      if (b.y < surfaceY(Math.max(0, Math.min(count - 1, Math.round(b.x / step))))) bubbles.splice(i, 1);
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  // Phones: the surface stays level with the ground as the device tilts.
  function onTilt(event: DeviceOrientationEvent) {
    if (event.gamma == null || event.beta == null) return;
    const angle = screen.orientation?.angle ?? 0;
    const roll = angle === 90 ? event.beta : angle === 270 ? -event.beta : event.gamma;
    targetSlope = Math.max(-MAX_TILT, Math.min(MAX_TILT, Math.tan((roll * Math.PI) / 180)));
  }

  // Laptops (and phones without tilt access): the pointer leans the surface and stirs it.
  let pointerY = 0;
  function onPointer(event: PointerEvent) {
    if (!tilt) targetSlope = (event.clientX / width - 0.5) * 0.25;
    const i = Math.max(0, Math.min(count - 1, Math.round(event.clientX / step)));
    if (Math.abs(event.clientY - surfaceY(i)) < 40) poke(event.clientX, (pointerY - event.clientY) * 0.25);
    pointerY = event.clientY;
  }

  function onScroll() {
    for (let i = 0; i < count; i++) speed[i]! += Math.sin(i * 0.35 + last / 300) * 0.5;
  }

  const onKey = (event: KeyboardEvent) => event.key === 'Escape' && drain();
  const onVisibility = () => {
    cancelAnimationFrame(frame);
    if (!document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  function drain() {
    draining = true;
    drainButton.remove();
  }

  function cleanup() {
    cancelAnimationFrame(frame);
    canvas.remove();
    removeEventListener('resize', resize);
    removeEventListener('deviceorientation', onTilt);
    removeEventListener('pointermove', onPointer);
    removeEventListener('scroll', onScroll);
    removeEventListener('keydown', onKey);
    document.removeEventListener('visibilitychange', onVisibility);
    onDrained();
  }

  resize();
  addEventListener('resize', resize);
  if (tilt) addEventListener('deviceorientation', onTilt);
  addEventListener('pointermove', onPointer);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', onVisibility);
  drainButton.addEventListener('click', drain);
  frame = requestAnimationFrame(tick);
}
