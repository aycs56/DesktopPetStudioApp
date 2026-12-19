const { createCanvas, loadImage } = require("@napi-rs/canvas"),
  { once } = require("events");
const shot = JSON.parse(process.argv[2]),
  pets = shot.cast;
const W = 1280,
  H = 720,
  fps = 24,
  canvas = createCanvas(W, H),
  c = canvas.getContext("2d"),
  tau = Math.PI * 2;
const light = "#fff9e7",
  ink = "#102841",
  gold = "#ffcf66",
  mint = "#78edd9";
const rand = (n) => Math.sin(n * 776.91 + 14.1) * 19871 - Math.floor(Math.sin(n * 776.91 + 14.1) * 19871);
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 1 - (1 - clamp(x)) ** 3;
function rect(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
}
function ellipse(x, y, w, h, color) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, tau);
  c.fill();
}
function star(x, y, s, col) {
  rect(x - s * 0.2, y - s, s * 0.4, s * 2, col);
  rect(x - s, y - s * 0.2, s * 2, s * 0.4, col);
  rect(x - s * 0.49, y - s * 0.49, s * 0.98, s * 0.98, col);
}
function label(s, x, y, size, color = light, align = "left", font = "Segoe UI", max = 1200) {
  c.fillStyle = color;
  c.textAlign = align;
  c.font = "900 " + size + 'px "' + font + '"';
  c.fillText(s, x, y, max);
}
function skyline(t, index) {
  const schemes = [
    ["#0d2147", "#385782", "#fa9973"],
    ["#411f55", "#985975", "#ffb698"],
    ["#032c43", "#11605f", "#91dcc1"],
    ["#422344", "#994b4c", "#ffd081"],
    ["#1b1546", "#51418c", "#fc9aca"],
    ["#093c52", "#137897", "#fbd29b"],
  ];
  const colors = schemes[(index + 6) % 6];
  const g = c.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, colors[0]);
  g.addColorStop(0.72, colors[1]);
  g.addColorStop(1, colors[2]);
  rect(0, 0, W, H, g);
  for (let j = 0; j < 110; j++) {
    const x = (rand(j) * W + t * 4) % W,
      y = rand(j + 501) * 510,
      s = Math.max(1, Math.floor(2.5 + 2 * Math.sin(3 * t + j)));
    if (j % 12 === 0) star(x, y, s * 2, "#ffecae");
    else rect(x, y, s * 0.76, s * 0.76, "#ffffedaa");
  }
  for (let j = 0; j < 2; j++) {
    for (let n = 0; n < 31; n++) {
      const x = 52 * n - t * (8 + 10 * j) - 6,
        y = 457 + 98 * j + Math.floor(rand(n + 110 * j) * 115);
      const color = j ? "#0c213c" : "#243958";
      rect(x, y, 52, 300, color);
      rect(x + 9, y - 9, 29, 10, color);
      if (n % 3 == 1) rect(x + 31, y - 36, 3, 39, color);
      for (let l = 0; l < 3; l++)
        for (let r = 0; r < 6; r++)
          if (rand(330 * n + 13 * l + 27 * r + j) > 0.43)
            rect(
              x + 5 + l * 15,
              y + 8 + r * 20,
              7,
              10,
              rand(n + l * r) > 0.6 ? "#ffca84a0" : "#aacbd766",
            );
    }
  }
  rect(0, 653, W, 67, "#07182f");
  rect(0, 653, W, 4, "#64849b");
}
function pet(i, x, y, h, t) {
  const img = pets[i].frames[Math.floor(t / 0.16) % 6],
    w = (h * img.width) / img.height;
  c.imageSmoothingEnabled = false;
  c.drawImage(img, Math.round(x - w / 2), Math.round(y - h), Math.round(w), Math.round(h));
}
function wordmark(y, z) {
  label("Desktop Pet Studio", 640, y + 6, z, "#091d39", "center", "Segoe UI", 1160);
  label("Desktop Pet Studio", 640, y, z, light, "center", "Segoe UI", 1160);
}
function banner(x, y, w, text) {
  rect(x + 5, y + 6, w, 41, "#091e35");
  rect(x, y, w, 41, mint);
  rect(x - 5, y + 6, 5, 29, mint);
  rect(x + w, y + 6, 5, 29, mint);
  label(text, x + w / 2, y + 29, 23, ink, "center", "Consolas", w - 20);
}

// Each shot starts at local frame zero. Sequence changes never shift baked-in timing.
function opening(t) {
  banner(496, 71, 288, "STEAM  /  WORKSHOP");
  wordmark(245 + 22 * (1 - ease(t * 1.8)), 98);
  pets.forEach((p, j) => {
    const x = 182 + j * 229,
      h = [211, 264, 288, 264, 216][j],
      k = ease((t - 0.065 * Math.abs(2 - j)) * 2.1);
    ellipse(x, 561, 85 * k, 12 * k, "#06152d77");
    pet(j, x, 565 + (1 - k) * 360, h, t + 0.16 * (j % 2));
  });
  for (let j = 0; j < 4; j++) star(297 + j * 229, 334 + Math.sin(j + t * 3) * 11, 8, gold);
}
function closing(t) {
  const rows = Math.ceil(Math.sqrt(pets.length / 3)),
    cols = Math.ceil(pets.length / rows);
  const gap = Math.min(240, 1160 / cols),
    pitch = 388 / rows,
    h = Math.min(pitch - 8, gap * 0.94);
  c.save();
  c.translate(640, 350);
  const zoom = 1 + 0.04 * (1 - ease(t)) + 0.018 * ease((t - 1) / 2.7);
  c.scale(zoom, zoom);
  c.translate(-640, -350);
  pets.forEach((p, j) => {
    const row = Math.floor(j / cols),
      count = Math.min(cols, pets.length - cols * row);
    const dx = ((j % cols) - (count - 1) / 2) * gap;
    const target = 570 - (rows - 1 - row) * pitch;
    const k = ease((t - (0.04 * j * 12) / pets.length) * 1.9);
    const x = 640 + dx + (1 - k) * Math.sign(dx) * 160,
      y = target + (1 - k) * 390;
    ellipse(x, target - 2, h * 0.4 * k, 9 * k, "#07182f88");
    pet(j, x, y, h, t + j * 0.23);
  });
  c.restore();
  const stamp = ease((t - 0.32) * 2.4);
  c.globalAlpha = stamp;
  banner(500, 38, 280, "STEAM  /  WORKSHOP");
  wordmark(166 - 27 * (1 - stamp), 82);
  c.globalAlpha = 1;
  const span = 196 * ease((t - 0.71) * 2.35);
  if (span > 0) {
    rect(640 - span, 183, 2 * span, 3, gold);
    star(640 - span, 184, 6, gold);
    star(640 + span, 184, 6, gold);
  }
  if (t > 3.58) rect(0, 0, W, H, "rgba(6,19,38," + clamp((t - 3.58) / 0.37) + ")");
}
// The two featured costumes carry the same thread into the moonlit scene.
function thread(t, x, y, rose) {
  const progress = ease((t - 0.12) * 0.95);
  const col = rose ? "#ff94a5" : "#ffda82";
  c.lineWidth = 3;
  c.strokeStyle = col;
  c.beginPath();
  for (let j = 0; j <= Math.floor(155 * progress); j++) {
    const k = j / 155,
      px = x + 516 * k;
    const py = y + 13 * Math.sin(k * tau * 1.7 + t * 2.3) + 6 * Math.cos(k * tau * 3 + t * 3);
    if (j === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
    if (j === Math.floor(155 * progress)) star(px, py, 10, light);
  }
  c.stroke();
}
function portrait(t) {
  const p = pets[0],
    entry = ease(t * 3.6),
    bob = 4 * Math.sin(t * 3.2);
  const x = 917 + 68 * (1 - entry),
    y = 323 + bob,
    radius = 234 + 5 * Math.sin(t * 2.3);
  ellipse(x, y, radius + 12, radius + 12, "#061c33");
  ellipse(x, y, radius + 6, radius + 6, light);
  ellipse(x, y, radius, radius, p.bg);
  c.save();
  c.beginPath();
  c.arc(x, y, radius, 0, tau);
  c.clip();
  c.translate(x, y);
  c.rotate(0.13 * t);
  for (let j = 0; j < 16; j++) {
    c.rotate(tau / 16);
    c.fillStyle = "#ffffff64";
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-25, -258);
    c.lineTo(25, -258);
    c.fill();
  }
  c.restore();
  ellipse(x, 527, 158, 18, "#07234b3b");
  pet(0, x, 539 + bob, 428 + 10 * (1 - entry), t);
  const rose = p.key === "11",
    paired = rose || p.key === "12";
  for (let j = 0; j < 10; j++) {
    const a = (j * tau) / 10 + t * 0.22;
    star(
      x + Math.cos(a) * 264,
      y + Math.sin(a) * 257,
      8 + 4 * Math.sin(t * 6 + j),
      j % 2 ? (rose ? "#ff9db0" : gold) : light,
    );
  }
  const left = 93 - 68 * (1 - entry);
  banner(left, 114, 246, "STEAM WORKSHOP");
  const words = p.name.split(" ");
  const lines =
    p.name === "Overtime Office Worker"
      ? ["Overtime", "Office Worker"]
      : words.length > 1
        ? [words.slice(0, -1).join(" "), words.at(-1)]
        : words;
  lines.forEach((s, j) => {
    label(s, left, 275 + j * 93, 94, ink, "left", "Segoe UI", 540);
    label(s, left, 270 + j * 93, 94, light, "left", "Segoe UI", 540);
  });
  label(p.action, left + 2, 442, 42, ink, "left", "Segoe UI", 510);
  label(p.action, left, 439, 42, gold, "left", "Segoe UI", 510);
  if (paired) thread(t, left, 483, rose);
}
function draw(frame) {
  const t = frame / fps;
  const theme = { 11: 1, 12: 0 }[pets[0].key] ?? (Number(pets[0].key) - 1) % 6;
  skyline(t, shot.kind === "pet" ? theme : 0);
  if (shot.kind === "intro") opening(t);
  else if (shot.kind === "outro") closing(t);
  else portrait(t);
  // The same outgoing wipe works with any following clip.
  const remaining = shot.frames - frame;
  if (shot.kind !== "outro" && remaining <= 5) {
    const pos = (1 - remaining / 6) * 1770;
    for (let j = 0; j < 3; j++) {
      const edge = pos - j * 39;
      c.fillStyle = [ink, light, mint][j];
      c.beginPath();
      c.moveTo(-10, 0);
      c.lineTo(edge, 0);
      c.lineTo(edge - 172, H);
      c.lineTo(-10, H);
      c.fill();
    }
  }
}
(async () => {
  for (const p of pets) {
    p.frames = await Promise.all(
      Array.from({ length: 6 }, (_, i) => loadImage(p.key + "-" + (i + 1) + ".png")),
    );
  }
  if (process.argv[3]) {
    draw(Number(process.argv[3]));
    process.stdout.write(canvas.toBuffer("image/png"));
    return;
  }
  for (let i = 0; i < shot.frames; i++) {
    draw(i);
    if (!process.stdout.write(canvas.data())) await once(process.stdout, "drain");
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
