export const species = ['Beetle', 'Ant', 'Ladybug', 'Spider', 'Firefly', 'Centipede'] as const;
type Point = { x: number; y: number };
type Leg = { side: number; index: number; foot: Point; from: Point; to: Point; swing: number; group: number };
export type Bug = {
  x: number; y: number; angle: number; target: number; phase: number;
  speed: number; rest: number; kind: number; scale: number;
  legs: Leg[]; variation: number;
};

const palettes = [
  ['#14291c', '#779763', '#a0b383'],
  ['#382116', '#95613d', '#bf986d'],
  ['#712319', '#cc5034', '#e39465'],
  ['#352a20', '#846f4e', '#b9a47c'],
  ['#1c281d', '#777047', '#c7bb79'],
  ['#3e3020', '#927443', '#c8a76e'],
];

function pairs(kind: number) { return kind === 3 ? 4 : kind === 5 ? 11 : 3; }
function hip(bug: Bug, index: number, side: number): Point {
  const count = pairs(bug.kind);
  const y = (index - (count - 1) / 2) * (bug.kind === 5 ? 4.6 : bug.kind === 3 ? 4.5 : 5);
  return { x: side * (bug.kind === 1 ? 2.4 : bug.kind === 5 ? 3.4 : 4.5), y };
}
function restFoot(bug: Bug, index: number, side: number): Point {
  const h = hip(bug, index, side);
  const count = pairs(bug.kind);
  const reach = bug.kind === 3 ? 24 : bug.kind === 5 ? 11 : bug.kind === 1 ? 14 : 18;
  return { x: side * reach, y: h.y + (index / Math.max(1, count - 1) - 0.5) * (bug.kind === 3 ? 22 : 15) };
}
function toWorld(bug: Bug, point: Point): Point {
  const angle = bug.angle + Math.PI / 2;
  return {
    x: bug.x + (point.x * Math.cos(angle) - point.y * Math.sin(angle)) * bug.scale,
    y: bug.y + (point.x * Math.sin(angle) + point.y * Math.cos(angle)) * bug.scale,
  };
}
function toLocal(bug: Bug, point: Point): Point {
  const angle = bug.angle + Math.PI / 2;
  const dx = (point.x - bug.x) / bug.scale, dy = (point.y - bug.y) / bug.scale;
  return { x: dx * Math.cos(angle) + dy * Math.sin(angle), y: -dx * Math.sin(angle) + dy * Math.cos(angle) };
}
function initializeLegs(bug: Bug): Leg[] {
  return Array.from({ length: pairs(bug.kind) * 2 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1, index = Math.floor(i / 2);
    const foot = toWorld(bug, restFoot(bug, index, side));
    return { side, index, foot, from: { ...foot }, to: { ...foot }, swing: 1, group: (index + (side === 1 ? 1 : 0)) % 2 };
  });
}

export function createBugs(count: number, width: number, height: number): Bug[] {
  return Array.from({ length: count }, (_, i) => {
    const kind = i % species.length;
    const bug: Bug = {
      x: Math.random() * width, y: Math.random() * height,
      angle: Math.random() * Math.PI * 2, target: Math.random() * Math.PI * 2,
      phase: Math.random() * Math.PI * 2, speed: kind === 1 ? 17 + Math.random() * 14 : 7 + Math.random() * 13,
      rest: 0, kind, scale: (kind === 1 ? 0.7 : 0.85) + Math.random() * 0.45,
      legs: [], variation: Math.random(),
    };
    bug.legs = initializeLegs(bug);
    return bug;
  });
}

function updateFeet(bug: Bug, dt: number, moving: boolean) {
  for (const leg of bug.legs) {
    if (leg.swing < 1) {
      leg.swing = Math.min(1, leg.swing + dt * (bug.kind === 5 ? 7 : 5.5));
      const t = leg.swing * leg.swing * (3 - 2 * leg.swing);
      leg.foot = { x: leg.from.x + (leg.to.x - leg.from.x) * t, y: leg.from.y + (leg.to.y - leg.from.y) * t };
      continue;
    }
    if (!moving) continue;
    const desired = toWorld(bug, restFoot(bug, leg.index, leg.side));
    const stretch = Math.hypot(leg.foot.x - desired.x, leg.foot.y - desired.y);
    const threshold = (bug.kind === 3 ? 8 : bug.kind === 5 ? 3.5 : 6) * bug.scale;
    const gait = bug.kind === 5
      ? Math.sin(bug.phase - leg.index * 0.6 + (leg.side === 1 ? Math.PI : 0)) > 0
      : Math.floor(bug.phase / Math.PI) % 2 === leg.group;
    if (stretch > threshold && (gait || stretch > threshold * 1.7)) {
      const advance = bug.speed * 0.2;
      leg.from = { ...leg.foot };
      leg.to = { x: desired.x + Math.cos(bug.angle) * advance, y: desired.y + Math.sin(bug.angle) * advance };
      leg.swing = 0;
    }
  }
}

export function stepBug(bug: Bug, dt: number, width: number, height: number, pointer: Point, obstacles: DOMRect[]) {
  dt = Math.max(0, Math.min(dt, 0.05));
  if (bug.rest > 0) {
    bug.rest -= dt;
    updateFeet(bug, dt, false);
    return;
  }
  if (Math.random() < dt * 0.035) bug.rest = 0.7 + Math.random() * 3.5;
  if (Math.random() < dt * 0.35) bug.target += (Math.random() - 0.5) * 1.25;
  const dx = bug.x - pointer.x, dy = bug.y - pointer.y;
  if (Math.hypot(dx, dy) < 100) bug.target = Math.atan2(dy, dx) + (bug.kind === 1 ? Math.PI : 0);
  if (bug.x < 32 || bug.x > width - 32 || bug.y < 32 || bug.y > height - 32) {
    bug.target = Math.atan2(height / 2 - bug.y, width / 2 - bug.x);
  }
  for (const rect of obstacles) {
    if (bug.x > rect.left - 18 && bug.x < rect.right + 18 && bug.y > rect.top - 18 && bug.y < rect.bottom + 18) {
      bug.target = Math.atan2(bug.y - (rect.top + rect.bottom) / 2, bug.x - (rect.left + rect.right) / 2);
    }
  }
  const turn = Math.atan2(Math.sin(bug.target - bug.angle), Math.cos(bug.target - bug.angle));
  bug.angle += turn * Math.min(dt * (bug.kind === 5 ? 1.4 : 2.2), 1);
  const turnSlowdown = 1 - Math.min(Math.abs(turn) / Math.PI, 0.65);
  bug.x = Math.max(5, Math.min(width - 5, bug.x + Math.cos(bug.angle) * bug.speed * dt * turnSlowdown));
  bug.y = Math.max(5, Math.min(height - 5, bug.y + Math.sin(bug.angle) * bug.speed * dt * turnSlowdown));
  bug.phase += dt * bug.speed * (bug.kind === 5 ? 0.5 : 0.42);
  updateFeet(bug, dt, true);
}

function ellipse(c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, dark: string, light: string, skeleton: boolean) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (!skeleton) {
    const gradient = c.createRadialGradient(x - rx * 0.4, y - ry * 0.3, 0.5, x, y, Math.max(rx, ry));
    gradient.addColorStop(0, light);
    gradient.addColorStop(0.55, dark);
    gradient.addColorStop(1, '#10130c');
    c.fillStyle = gradient;
    c.fill();
  }
  c.stroke();
}

export function drawBug(c: CanvasRenderingContext2D, bug: Bug, skeleton: boolean) {
  const [dark, light, highlight] = palettes[bug.kind];
  c.save();
  c.translate(bug.x, bug.y);
  c.rotate(bug.angle + Math.PI / 2);
  c.scale(bug.scale, bug.scale);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  if (!skeleton) {
    c.fillStyle = '#00000035';
    c.beginPath();
    c.ellipse(2, 6, bug.kind === 3 ? 12 : 10, bug.kind === 5 ? 31 : 17, 0, 0, Math.PI * 2);
    c.fill();
  }

  for (const leg of bug.legs) {
    const h = hip(bug, leg.index, leg.side);
    const foot = toLocal(bug, leg.foot);
    const dx = foot.x - h.x, dy = foot.y - h.y;
    const upper = bug.kind === 3 ? 13 : bug.kind === 5 ? 6 : 10;
    const lower = bug.kind === 3 ? 16 : bug.kind === 5 ? 8 : 13;
    const distance = Math.max(0.5, Math.min(Math.hypot(dx, dy), upper + lower - 0.1));
    const direction = Math.atan2(dy, dx);
    const bend = Math.acos(Math.max(-1, Math.min(1, (upper * upper + distance * distance - lower * lower) / (2 * upper * distance))));
    const knee = { x: h.x + Math.cos(direction - bend * leg.side) * upper, y: h.y + Math.sin(direction - bend * leg.side) * upper };
    const lift = Math.sin(leg.swing * Math.PI) * 1.8;
    const path = () => {
      c.beginPath(); c.moveTo(h.x, h.y); c.lineTo(knee.x, knee.y - lift); c.lineTo(foot.x, foot.y - lift * 0.5); c.stroke();
    };
    c.strokeStyle = skeleton ? '#9ed6ac' : '#161b12';
    c.lineWidth = skeleton ? 0.8 : bug.kind === 3 ? 2.1 : 1.7;
    path();
    if (!skeleton) { c.strokeStyle = light; c.lineWidth = 0.6; path(); }
    for (const joint of [h, knee]) {
      c.beginPath(); c.arc(joint.x, joint.y, skeleton ? 1.3 : 1.05, 0, Math.PI * 2);
      c.fillStyle = skeleton ? '#c7efcf' : dark; c.fill();
    }
    c.beginPath(); c.moveTo(foot.x, foot.y); c.lineTo(foot.x + leg.side * 1.5, foot.y - 1); c.stroke();
    if (bug.kind === 3 && !skeleton) {
      for (let i = 1; i < 4; i++) {
        const t = i / 5;
        c.beginPath(); c.moveTo(knee.x + (foot.x - knee.x) * t, knee.y + (foot.y - knee.y) * t);
        c.lineTo(knee.x + (foot.x - knee.x) * t + leg.side * 1.7, knee.y + (foot.y - knee.y) * t - 1.5); c.stroke();
      }
    }
  }

  c.lineWidth = skeleton ? 0.75 : 0.65;
  c.strokeStyle = skeleton ? '#9ed6ac' : highlight;
  const body = (x: number, y: number, rx: number, ry: number, color = dark, sheen = light) => ellipse(c, x, y, rx, ry, color, sheen, skeleton);
  let headY = -11;
  if (bug.kind === 5) {
    for (let i = 10; i >= 0; i--) {
      const sway = Math.sin(bug.phase * 0.4 - i * 0.45) * (i / 10) * 1.6;
      body(sway, i * 4.6 - 23, 4.4 - Math.abs(i - 4) * 0.16, 3.6);
    }
    headY = -28; body(0, headY, 4.8, 4.1);
  } else if (bug.kind === 1) {
    body(0, 10, 5.2, 8); body(0, 1, 2.1, 3.2); body(0, -4.5, 3.4, 5.2); body(0, -12, 4.4, 4.8);
    headY = -14;
    c.beginPath(); c.moveTo(-2.6, -16); c.lineTo(-1, -18); c.moveTo(2.6, -16); c.lineTo(1, -18); c.stroke();
  } else if (bug.kind === 3) {
    body(0, 8, 8.5, 11.5); body(0, -6, 5.6, 6.6);
    if (!skeleton) {
      c.fillStyle = '#a08a5860'; c.beginPath(); c.ellipse(0, 7, 2.1, 7.8, 0, 0, Math.PI * 2); c.fill();
    }
    for (const side of [-1, 1]) { body(side * 2.5, -13, 1.5, 2.8); }
  } else {
    body(0, 4, bug.kind === 2 ? 9.2 : 8.6, bug.kind === 2 ? 10.6 : 13.3);
    body(0, -8, 6.1, 4.3); body(0, -13, 4.4, 3.6);
    c.beginPath(); c.moveTo(0, -3); c.quadraticCurveTo(0.5, 7, 0, 17); c.stroke();
    if (bug.kind === 0 && !skeleton) {
      c.strokeStyle = '#9aaf713d'; c.lineWidth = 0.55;
      for (const side of [-1, 1]) for (let i = 1; i <= 3; i++) {
        c.beginPath(); c.moveTo(side * i * 1.8, -3); c.quadraticCurveTo(side * (i * 1.8 + 2), 5, side * i * 1.5, 14); c.stroke();
      }
    }
    if (bug.kind === 2 && !skeleton) {
      c.fillStyle = '#171a12';
      for (const side of [-1, 1]) for (const [x, y, radius] of [[4, 0, 2], [5, 7, 2.1], [2.8, 12, 1.6]]) {
        c.beginPath(); c.ellipse(side * x, y, radius, radius * 1.1, 0, 0, Math.PI * 2); c.fill();
      }
    }
    if (bug.kind === 4 && !skeleton) {
      c.shadowColor = '#dac879'; c.shadowBlur = 8 + Math.sin(bug.phase * 0.2) * 3;
      body(0, 14, 4.2, 4, '#b7983d', '#f1e2a0'); c.shadowBlur = 0;
    }
  }

  c.strokeStyle = skeleton ? '#9ed6ac' : highlight;
  c.lineWidth = 0.8;
  if (bug.kind !== 3) {
    for (const side of [-1, 1]) {
      const twitch = Math.sin(bug.phase * 0.24 + side) * 1.9;
      c.beginPath(); c.moveTo(side * 2.2, headY - 2);
      c.lineTo(side * (5 + twitch * 0.3), headY - 8);
      c.quadraticCurveTo(side * (8 + twitch), headY - 11, side * (10 + twitch), headY - 10); c.stroke();
      if (bug.kind === 0 || bug.kind === 2) body(side * (10 + twitch), headY - 10, 0.9, 1.5);
    }
  }
  if (!skeleton) {
    c.fillStyle = '#0b100a';
    for (const side of [-1, 1]) { c.beginPath(); c.arc(side * 3.2, headY, 1, 0, Math.PI * 2); c.fill(); }
  }
  c.restore();
}
