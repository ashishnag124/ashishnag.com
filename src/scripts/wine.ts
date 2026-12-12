// "Pour a glass": a bottle tips in at the top of the page and glugs red wine until the viewport is
// full, in about ten seconds. The poured wine is droplets under gravity; the pool's surface is a row
// of springs that slosh when the device tilts (phones) or the pointer moves (laptops).
// Hand-written on purpose: particle-fluid libraries (LiquidFun builds) cost 100 KB or more and need
// thousands of particles to fill a screen. Loaded only on request.

const FILL_SECONDS = 9.5;
const GLUG_SECONDS = 0.5; // one glug: wine comes out for the first part, air goes in for the rest
const GLUG_OPEN = 0.62;
const BOTTLE_ANGLE = (-30 * Math.PI) / 180; // neck down and to the left
const WINE = 'rgb(158, 24, 56)';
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
  const drops: { x: number; y: number; vx: number; vy: number; r: number; splash: boolean }[] = [];
  let elapsed = 0;
  let bottleIn = 0; // 0 = out of view, 1 = tipped and pouring
  let bottleLength = 0;
  let mouthX = 0;
  let mouthY = 0;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bottleLength = Math.max(190, Math.min(360, width * 0.5));
    mouthX = width * 0.6;
    mouthY = bottleLength * 0.66; // low enough that the whole tipped bottle is on screen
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

  // The bottle, drawn with its mouth at the origin and its body along +x, then tipped into place.
  function drawBottle() {
    if (bottleIn <= 0) return;
    const ease = bottleIn * bottleIn * (3 - 2 * bottleIn);
    const L = bottleLength;
    const neck = L * 0.055;
    const body = L * 0.14;
    const glug = elapsed % GLUG_SECONDS;
    ctx.save();
    ctx.translate(mouthX + (1 - ease) * L * 0.5, mouthY - (1 - ease) * L);
    ctx.rotate(BOTTLE_ANGLE - (1 - ease) * 1.1 + (ease === 1 ? Math.sin((glug / GLUG_SECONDS) * Math.PI * 2) * 0.02 : 0));

    const outline = () => {
      ctx.beginPath();
      ctx.moveTo(0, -neck);
      ctx.lineTo(L * 0.3, -neck);
      ctx.bezierCurveTo(L * 0.38, -neck, L * 0.4, -body, L * 0.48, -body);
      ctx.lineTo(L * 0.97, -body);
      ctx.quadraticCurveTo(L, -body, L, -body * 0.8);
      ctx.lineTo(L, body * 0.8);
      ctx.quadraticCurveTo(L, body, L * 0.97, body);
      ctx.lineTo(L * 0.48, body);
      ctx.bezierCurveTo(L * 0.4, body, L * 0.38, neck, L * 0.3, neck);
      ctx.lineTo(0, neck);
      ctx.closePath();
    };
    outline();
    ctx.fillStyle = 'rgb(46, 74, 56)'; // green glass
    ctx.fill();

    // Wine inside, an air bubble travelling up the neck on each glug, then the label and foil.
    ctx.save();
    outline();
    ctx.clip();
    ctx.fillStyle = 'rgb(70, 14, 34)';
    ctx.fillRect(0, -body * 0.2, L, body * 1.3);
    const air = ((elapsed + GLUG_SECONDS * (1 - GLUG_OPEN)) % GLUG_SECONDS) / GLUG_SECONDS;
    ctx.fillStyle = 'rgb(120, 150, 128)';
    ctx.beginPath();
    ctx.arc(air * L * 0.7, 0, L * 0.02 * (1 + air * 1.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgb(240, 232, 214)';
    ctx.fillRect(L * 0.56, -body, L * 0.3, body * 2);
    ctx.fillStyle = 'rgb(123, 30, 43)';
    ctx.fillRect(L * 0.62, -body * 0.35, L * 0.18, body * 0.7);
    ctx.fillRect(0, -neck * 1.15, L * 0.11, neck * 2.3);
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    drawBottle();
    if (level <= 0 && !drops.length) return;
    const fill = ctx.createLinearGradient(0, height * (1 - level), 0, height);
    fill.addColorStop(0, 'rgb(158, 24, 56)');
    fill.addColorStop(1, 'rgb(96, 10, 34)');

    // Falling wine: each drop is stretched along its direction of travel so a burst reads as a stream.
    ctx.fillStyle = WINE;
    for (const d of drops) {
      const fall = Math.hypot(d.vx, d.vy);
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.r, d.r * (1 + fall / 500), Math.atan2(d.vy, d.vx) - Math.PI / 2, 0, Math.PI * 2);
      ctx.fill();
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
    elapsed += dt;
    const pouring = !draining && level < 1;
    bottleIn = Math.max(0, Math.min(1, bottleIn + (pouring ? dt : -dt) / 0.45));
    if (draining) level -= dt / DRAIN_SECONDS;
    if (draining && level <= 0) return cleanup();

    // Glugging: wine leaves in pulses, and the level rises with what has been poured.
    const phase = (elapsed % GLUG_SECONDS) / GLUG_SECONDS;
    const pulse = pouring && bottleIn === 1 && phase < GLUG_OPEN ? Math.sin((Math.PI * phase) / GLUG_OPEN) : 0;
    if (pulse > 0) {
      level = Math.min(1, level + ((dt / FILL_SECONDS) * pulse) / (GLUG_OPEN * (2 / Math.PI)));
      for (let n = 110 * pulse * dt + Math.random(); n >= 1; n--) {
        const speed = 180 + Math.random() * 140;
        drops.push({
          x: mouthX + (Math.random() - 0.5) * 6,
          y: mouthY + (Math.random() - 0.5) * 6,
          vx: -Math.cos(BOTTLE_ANGLE) * speed,
          vy: -Math.sin(BOTTLE_ANGLE) * speed,
          r: bottleLength * (0.018 + Math.random() * 0.022) * (0.6 + pulse * 0.6),
          splash: false,
        });
      }
    }
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i]!;
      d.vy += 2200 * dt;
      d.vx += slope * 900 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      const column = Math.max(0, Math.min(count - 1, Math.round(d.x / step)));
      if (d.y < surfaceY(column) && d.y < height + 20) continue;
      drops.splice(i, 1);
      if (d.splash || draining) continue;
      // Landing: dent the surface, send a bubble down and sometimes throw a small splash back up.
      poke(d.x, Math.min(6, d.r * d.vy * 0.0012));
      if (Math.random() < 0.5) bubbles.push({ x: d.x + (Math.random() - 0.5) * 50, y: Math.min(height, surfaceY(column) + 30 + Math.random() * 120), r: 1.5 + Math.random() * 3, v: 40 + Math.random() * 60 });
      if (Math.random() < 0.35 && level > 0.02) drops.push({ x: d.x, y: surfaceY(column) - 2, vx: (Math.random() - 0.5) * 320, vy: -(160 + Math.random() * 260), r: 1.5 + Math.random() * 2.5, splash: true });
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
