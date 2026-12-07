import { animate, inView, motionValue, scroll, spring, stagger } from 'motion';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Create a 3D rectangular prism with optional Z-explode offset vector and surface decals.
 * Decals are defined in normalized face coordinates [-1..1] on the front (+Z) face
 * so typography bars, charts, dots, and grids rotate in true 3D perspective.
 */
function makeBox({
  cx,
  cy,
  cz,
  sx,
  sy,
  sz,
  tone = 'light',
  wire = false,
  explode = [0, 0, 0],
  bobPhase = 0,
  decals = [],
  connectors = [],
}) {
  const hx = sx / 2;
  const hy = sy / 2;
  const hz = sz / 2;
  const v = [
    [cx - hx, cy - hy, cz - hz], // 0
    [cx + hx, cy - hy, cz - hz], // 1
    [cx + hx, cy + hy, cz - hz], // 2
    [cx - hx, cy + hy, cz - hz], // 3
    [cx - hx, cy - hy, cz + hz], // 4
    [cx + hx, cy - hy, cz + hz], // 5
    [cx + hx, cy + hy, cz + hz], // 6
    [cx - hx, cy + hy, cz + hz], // 7
  ];
  const faces = [
    [4, 5, 6, 7], // Front (+Z)
    [1, 0, 3, 2], // Back (-Z)
    [5, 1, 2, 6], // Right (+X)
    [0, 4, 7, 3], // Left (-X)
    [7, 6, 2, 3], // Top (+Y)
    [0, 1, 5, 4], // Bottom (-Y)
  ];
  return { cx, cy, cz, sx, sy, sz, v, faces, tone, wire, explode, bobPhase, decals, connectors };
}

const SCULPTURES = {
  web: {
    label: 'Websites',
    coords: 'VIEW 01 · WEB ARCHITECTURE',
    spec: 'Responsive layout grid, semantic HTML, and fast initial load.',
    camera: { rx: -0.3, ry: -0.46 },
    ringRadius: 1.88,
    ringY: -0.95,
    boxes: [
      // Rear architectural blueprint wireframe frame
      makeBox({
        cx: 0.14,
        cy: -0.06,
        cz: -0.58,
        sx: 2.38,
        sy: 1.5,
        sz: 0.05,
        tone: 'ghost',
        wire: true,
        explode: [0, 0, -0.42],
      }),
      // Main sculpted dark obsidian browser chassis
      makeBox({
        cx: 0,
        cy: 0,
        cz: -0.18,
        sx: 2.44,
        sy: 1.56,
        sz: 0.14,
        tone: 'dark',
        explode: [0, 0, -0.1],
        decals: [
          // Subtle inner structural layout grid lines on chassis surface
          { type: 'line', x1: -0.88, y1: 0.62, x2: 0.88, y2: 0.62, stroke: 'rgba(255,255,255,0.16)' },
          { type: 'line', x1: -0.88, y1: -0.68, x2: 0.88, y2: -0.68, stroke: 'rgba(255,255,255,0.12)' },
          { type: 'line', x1: 0.08, y1: 0.56, x2: 0.08, y2: -0.62, stroke: 'rgba(255,255,255,0.08)' },
        ],
      }),
      // Top browser chrome bar (traffic light dots + URL pill + nav links)
      makeBox({
        cx: 0,
        cy: 0.59,
        cz: 0.04,
        sx: 2.22,
        sy: 0.21,
        sz: 0.07,
        tone: 'mid',
        explode: [0, 0.16, 0.14],
        bobPhase: 0.4,
        decals: [
          { type: 'dot', x: -0.88, y: 0, r: 2.2, fill: 'rgba(255,255,255,0.9)' },
          { type: 'dot', x: -0.8, y: 0, r: 2.2, fill: 'rgba(255,255,255,0.5)' },
          { type: 'dot', x: -0.72, y: 0, r: 2.2, fill: 'rgba(255,255,255,0.3)' },
          { type: 'rect', x: -0.35, y: -0.28, w: 0.68, h: 0.56, fill: 'rgba(255,255,255,0.12)', stroke: 'rgba(255,255,255,0.28)' },
          { type: 'rect', x: 0.54, y: -0.22, w: 0.14, h: 0.44, fill: 'rgba(255,255,255,0.35)' },
          { type: 'rect', x: 0.72, y: -0.26, w: 0.18, h: 0.52, fill: 'rgba(255,255,255,0.92)' },
        ],
      }),
      // Hero typography & CTA focal slab (crisp bright white)
      makeBox({
        cx: -0.48,
        cy: 0.04,
        cz: 0.24,
        sx: 1.18,
        sy: 0.72,
        sz: 0.11,
        tone: 'bright',
        explode: [-0.14, 0.06, 0.34],
        bobPhase: 1.2,
        connectors: [[-0.48, 0.04, -0.1]],
        decals: [
          // Eyebrow pill
          { type: 'rect', x: -0.8, y: 0.54, w: 0.44, h: 0.14, fill: 'rgba(0,0,0,0.15)' },
          // Bold headline bars
          { type: 'rect', x: -0.8, y: 0.22, w: 1.42, h: 0.18, fill: '#0a0a0a' },
          { type: 'rect', x: -0.8, y: -0.04, w: 1.12, h: 0.18, fill: '#0a0a0a' },
          // Body copy micro lines
          { type: 'rect', x: -0.8, y: -0.28, w: 1.32, h: 0.07, fill: 'rgba(0,0,0,0.35)' },
          { type: 'rect', x: -0.8, y: -0.42, w: 0.94, h: 0.07, fill: 'rgba(0,0,0,0.28)' },
          // Primary & secondary CTA pills
          { type: 'rect', x: -0.8, y: -0.76, w: 0.56, h: 0.22, fill: '#000000' },
          { type: 'rect', x: -0.16, y: -0.76, w: 0.48, h: 0.22, fill: 'transparent', stroke: 'rgba(0,0,0,0.55)' },
        ],
      }),
      // Architectural visual showcase card (right)
      makeBox({
        cx: 0.64,
        cy: 0.12,
        cz: 0.18,
        sx: 0.86,
        sy: 0.56,
        sz: 0.09,
        tone: 'light',
        explode: [0.16, 0.08, 0.26],
        bobPhase: 2.1,
        connectors: [[0.64, 0.12, -0.1]],
        decals: [
          // Architectural geometric motif on the visual card
          { type: 'rect', x: -0.74, y: -0.68, w: 1.48, h: 1.36, fill: 'rgba(0,0,0,0.72)', stroke: 'rgba(255,255,255,0.4)' },
          { type: 'line', x1: -0.74, y1: -0.68, x2: 0.74, y2: 0.68, stroke: 'rgba(255,255,255,0.32)' },
          { type: 'rect', x: -0.34, y: -0.34, w: 0.68, h: 0.68, fill: 'rgba(255,255,255,0.92)' },
          { type: 'rect', x: 0.04, y: -0.34, w: 0.3, h: 0.36, fill: '#0a0a0a' },
        ],
      }),
      // Lower 3-column feature bento strip
      makeBox({
        cx: -0.74,
        cy: -0.52,
        cz: 0.14,
        sx: 0.66,
        sy: 0.24,
        sz: 0.08,
        tone: 'mid',
        explode: [-0.12, -0.14, 0.22],
        bobPhase: 2.8,
        decals: [
          { type: 'rect', x: -0.76, y: 0.14, w: 0.55, h: 0.22, fill: 'rgba(255,255,255,0.85)' },
          { type: 'rect', x: -0.76, y: -0.34, w: 1.32, h: 0.14, fill: 'rgba(255,255,255,0.32)' },
        ],
      }),
      makeBox({
        cx: 0.0,
        cy: -0.52,
        cz: 0.22,
        sx: 0.66,
        sy: 0.24,
        sz: 0.08,
        tone: 'light',
        explode: [0, -0.14, 0.32],
        bobPhase: 3.4,
        decals: [
          { type: 'rect', x: -0.76, y: 0.14, w: 0.62, h: 0.22, fill: '#0a0a0a' },
          { type: 'rect', x: -0.76, y: -0.34, w: 1.24, h: 0.14, fill: 'rgba(0,0,0,0.38)' },
        ],
      }),
      makeBox({
        cx: 0.74,
        cy: -0.52,
        cz: 0.3,
        sx: 0.66,
        sy: 0.24,
        sz: 0.09,
        tone: 'bright',
        explode: [0.12, -0.14, 0.42],
        bobPhase: 4.0,
        decals: [
          { type: 'rect', x: -0.76, y: 0.14, w: 0.7, h: 0.22, fill: '#000000' },
          { type: 'rect', x: -0.76, y: -0.34, w: 1.38, h: 0.14, fill: 'rgba(0,0,0,0.4)' },
        ],
      }),
    ],
    // Floating satellite telemetry nodes orbiting in 3D space
    pulses: [
      { a: [-1.15, 0.64, 0.34], b: [1.15, 0.64, 0.34], speed: 0.45 },
      { a: [0.64, 0.12, -0.1], b: [0.64, 0.12, 0.56], speed: 0.7 },
    ],
  },

  mobile: {
    label: 'Mobile apps',
    coords: 'VIEW 02 · MOBILE PRODUCT',
    spec: 'iOS and Android user journeys, booking flows, and tactile controls.',
    camera: { rx: -0.24, ry: 0.44 },
    ringRadius: 1.62,
    ringY: -1.16,
    boxes: [
      // Rear wireframe precision guide
      makeBox({
        cx: -0.24,
        cy: -0.04,
        cz: -0.52,
        sx: 1.24,
        sy: 2.18,
        sz: 0.05,
        tone: 'ghost',
        wire: true,
        explode: [-0.2, 0, -0.38],
      }),
      // Sculpted smartphone obsidian chassis
      makeBox({
        cx: 0,
        cy: 0,
        cz: -0.12,
        sx: 1.26,
        sy: 2.34,
        sz: 0.18,
        tone: 'dark',
        explode: [0, 0, -0.08],
      }),
      // Side hardware power & volume buttons in true 3D
      makeBox({ cx: 0.65, cy: 0.36, cz: -0.12, sx: 0.05, sy: 0.28, sz: 0.06, tone: 'light', explode: [0.08, 0, -0.08] }),
      makeBox({ cx: -0.65, cy: 0.48, cz: -0.12, sx: 0.05, sy: 0.18, sz: 0.06, tone: 'light', explode: [-0.08, 0, -0.08] }),
      makeBox({ cx: -0.65, cy: 0.22, cz: -0.12, sx: 0.05, sy: 0.18, sz: 0.06, tone: 'light', explode: [-0.08, 0, -0.08] }),
      // Recessed OLED screen plane with Dynamic Island & home bar
      makeBox({
        cx: 0,
        cy: 0,
        cz: 0.0,
        sx: 1.1,
        sy: 2.12,
        sz: 0.05,
        tone: 'mid',
        explode: [0, 0, 0.06],
        decals: [
          // Dynamic Island pill
          { type: 'rect', x: -0.26, y: 0.86, w: 0.52, h: 0.07, fill: '#000000' },
          // Status indicators
          { type: 'rect', x: -0.82, y: 0.87, w: 0.22, h: 0.04, fill: 'rgba(255,255,255,0.65)' },
          { type: 'rect', x: 0.58, y: 0.87, w: 0.24, h: 0.04, fill: 'rgba(255,255,255,0.65)' },
          // Bottom home indicator bar
          { type: 'rect', x: -0.28, y: -0.92, w: 0.56, h: 0.03, fill: 'rgba(255,255,255,0.85)' },
        ],
      }),
      // Floating top hero greeting card
      makeBox({
        cx: 0,
        cy: 0.52,
        cz: 0.24,
        sx: 0.92,
        sy: 0.52,
        sz: 0.09,
        tone: 'bright',
        explode: [0, 0.12, 0.34],
        bobPhase: 0.6,
        connectors: [[0, 0.52, 0.02]],
        decals: [
          { type: 'dot', x: 0.72, y: 0.44, r: 4.5, fill: '#0a0a0a' },
          { type: 'rect', x: -0.8, y: 0.5, w: 0.56, h: 0.14, fill: 'rgba(0,0,0,0.28)' },
          { type: 'rect', x: -0.8, y: 0.08, w: 1.18, h: 0.22, fill: '#000000' },
          { type: 'rect', x: -0.8, y: -0.24, w: 0.9, h: 0.16, fill: 'rgba(0,0,0,0.55)' },
          { type: 'rect', x: -0.8, y: -0.66, w: 1.6, h: 0.16, fill: 'rgba(0,0,0,0.12)' },
        ],
      }),
      // 4 sculpted 3D day selector tiles (active day popped forward!)
      makeBox({ cx: -0.34, cy: 0.04, cz: 0.16, sx: 0.19, sy: 0.24, sz: 0.06, tone: 'light', explode: [-0.14, 0, 0.24], bobPhase: 1.1 }),
      makeBox({ cx: -0.11, cy: 0.04, cz: 0.16, sx: 0.19, sy: 0.24, sz: 0.06, tone: 'light', explode: [-0.05, 0, 0.24], bobPhase: 1.5 }),
      makeBox({
        cx: 0.12,
        cy: 0.04,
        cz: 0.32,
        sx: 0.21,
        sy: 0.27,
        sz: 0.1,
        tone: 'bright',
        explode: [0.05, 0.02, 0.48],
        bobPhase: 1.9,
        decals: [{ type: 'rect', x: -0.45, y: -0.2, w: 0.9, h: 0.4, fill: '#000000' }],
      }),
      makeBox({ cx: 0.35, cy: 0.04, cz: 0.16, sx: 0.19, sy: 0.24, sz: 0.06, tone: 'light', explode: [0.14, 0, 0.24], bobPhase: 2.3 }),
      // Floating appointment confirmation card
      makeBox({
        cx: 0,
        cy: -0.38,
        cz: 0.26,
        sx: 0.92,
        sy: 0.34,
        sz: 0.09,
        tone: 'dark',
        explode: [0, -0.08, 0.38],
        bobPhase: 2.9,
        connectors: [[0, -0.38, 0.02]],
        decals: [
          { type: 'dot', x: -0.74, y: 0.16, r: 3.5, fill: '#ffffff' },
          { type: 'rect', x: -0.52, y: 0.18, w: 0.95, h: 0.22, fill: '#ffffff' },
          { type: 'rect', x: -0.52, y: -0.36, w: 1.24, h: 0.15, fill: 'rgba(255,255,255,0.45)' },
        ],
      }),
      // Floating bottom app dock with 4 nav indicator squares
      makeBox({
        cx: 0,
        cy: -0.78,
        cz: 0.22,
        sx: 0.9,
        sy: 0.22,
        sz: 0.08,
        tone: 'bright',
        explode: [0, -0.18, 0.3],
        bobPhase: 3.6,
        decals: [
          { type: 'rect', x: -0.74, y: -0.28, w: 0.24, h: 0.56, fill: '#000000' },
          { type: 'rect', x: -0.3, y: -0.22, w: 0.22, h: 0.44, fill: 'rgba(0,0,0,0.32)' },
          { type: 'rect', x: 0.12, y: -0.22, w: 0.22, h: 0.44, fill: 'rgba(0,0,0,0.32)' },
          { type: 'rect', x: 0.52, y: -0.22, w: 0.22, h: 0.44, fill: 'rgba(0,0,0,0.32)' },
        ],
      }),
    ],
    pulses: [
      { a: [0.12, 0.04, 0.02], b: [0.12, 0.04, 0.62], speed: 0.85 },
      { a: [-0.66, -0.78, 0.22], b: [-0.66, 0.52, 0.22], speed: 0.55 },
    ],
  },

  saas: {
    label: 'SaaS',
    coords: 'VIEW 03 · SAAS SYSTEMS',
    spec: 'Focused MVPs, operational dashboards, and structured business workflows.',
    camera: { rx: -0.44, ry: -0.66 },
    ringRadius: 1.94,
    ringY: -1.04,
    boxes: [
      // Architectural platform chassis
      makeBox({
        cx: 0,
        cy: -0.64,
        cz: 0,
        sx: 2.34,
        sy: 0.14,
        sz: 1.86,
        tone: 'dark',
        explode: [0, -0.22, 0],
      }),
      // Recessed top surface plate on base
      makeBox({
        cx: 0,
        cy: -0.55,
        cz: 0,
        sx: 2.1,
        sy: 0.04,
        sz: 1.62,
        tone: 'mid',
        explode: [0, -0.14, 0],
      }),
      // 5 Rising 3D Telemetry Columns along the rear spine
      makeBox({ cx: -0.78, cy: -0.28, cz: -0.42, sx: 0.3, sy: 0.52, sz: 0.3, tone: 'mid', explode: [-0.14, 0.06, -0.16], bobPhase: 0.2 }),
      makeBox({ cx: -0.39, cy: -0.14, cz: -0.42, sx: 0.3, sy: 0.8, sz: 0.3, tone: 'light', explode: [-0.07, 0.12, -0.16], bobPhase: 0.9 }),
      makeBox({ cx: 0.0, cy: -0.02, cz: -0.42, sx: 0.3, sy: 1.04, sz: 0.3, tone: 'light', explode: [0, 0.18, -0.16], bobPhase: 1.6 }),
      makeBox({ cx: 0.39, cy: 0.14, cz: -0.42, sx: 0.3, sy: 1.36, sz: 0.3, tone: 'light', explode: [0.07, 0.24, -0.16], bobPhase: 2.3 }),
      makeBox({
        cx: 0.78,
        cy: 0.32,
        cz: -0.42,
        sx: 0.3,
        sy: 1.72,
        sz: 0.3,
        tone: 'bright',
        explode: [0.14, 0.3, -0.16],
        bobPhase: 3.0,
        decals: [
          { type: 'rect', x: -0.58, y: 0.72, w: 1.16, h: 0.12, fill: '#000000' },
          { type: 'rect', x: -0.58, y: 0.48, w: 0.84, h: 0.08, fill: 'rgba(0,0,0,0.45)' },
        ],
      }),
      // Front-left primary KPI & workflow card monolith
      makeBox({
        cx: -0.54,
        cy: -0.18,
        cz: 0.38,
        sx: 0.88,
        sy: 0.64,
        sz: 0.36,
        tone: 'bright',
        explode: [-0.16, 0.04, 0.26],
        bobPhase: 1.4,
        decals: [
          { type: 'rect', x: -0.76, y: 0.56, w: 0.7, h: 0.16, fill: 'rgba(0,0,0,0.35)' },
          { type: 'rect', x: -0.76, y: 0.12, w: 0.96, h: 0.28, fill: '#000000' },
          // Mini bar sparkline inside KPI block
          { type: 'rect', x: -0.76, y: -0.68, w: 0.24, h: 0.32, fill: 'rgba(0,0,0,0.28)' },
          { type: 'rect', x: -0.44, y: -0.68, w: 0.24, h: 0.48, fill: 'rgba(0,0,0,0.45)' },
          { type: 'rect', x: -0.12, y: -0.68, w: 0.24, h: 0.38, fill: 'rgba(0,0,0,0.35)' },
          { type: 'rect', x: 0.2, y: -0.68, w: 0.24, h: 0.62, fill: '#000000' },
          { type: 'rect', x: 0.52, y: -0.68, w: 0.24, h: 0.76, fill: '#000000' },
        ],
      }),
      // Front-center service node cube
      makeBox({
        cx: 0.22,
        cy: -0.28,
        cz: 0.38,
        sx: 0.44,
        sy: 0.44,
        sz: 0.36,
        tone: 'mid',
        explode: [0.04, 0, 0.26],
        bobPhase: 2.2,
        decals: [
          { type: 'dot', x: -0.52, y: 0.46, r: 2.6, fill: '#ffffff' },
          { type: 'rect', x: -0.58, y: -0.06, w: 1.16, h: 0.18, fill: 'rgba(255,255,255,0.8)' },
          { type: 'rect', x: -0.58, y: -0.42, w: 0.82, h: 0.14, fill: 'rgba(255,255,255,0.35)' },
        ],
      }),
      // Front-right API queue tower
      makeBox({
        cx: 0.76,
        cy: -0.14,
        cz: 0.38,
        sx: 0.42,
        sy: 0.72,
        sz: 0.36,
        tone: 'light',
        explode: [0.18, 0.08, 0.26],
        bobPhase: 3.1,
        decals: [
          { type: 'rect', x: -0.62, y: 0.52, w: 1.24, h: 0.16, fill: '#0a0a0a' },
          { type: 'rect', x: -0.62, y: 0.18, w: 1.24, h: 0.16, fill: 'rgba(0,0,0,0.45)' },
          { type: 'rect', x: -0.62, y: -0.16, w: 1.24, h: 0.16, fill: 'rgba(0,0,0,0.28)' },
          { type: 'rect', x: -0.62, y: -0.52, w: 0.86, h: 0.16, fill: '#0a0a0a' },
        ],
      }),
      // Upper floating orchestration wireframe frame
      makeBox({
        cx: 0,
        cy: 0.92,
        cz: 0.02,
        sx: 1.98,
        sy: 0.05,
        sz: 1.42,
        tone: 'ghost',
        wire: true,
        explode: [0, 0.42, 0],
      }),
    ],
    // Floating 3D trendline connecting telemetry peaks + vertical data streams
    trendline: [
      [-0.78, 0.12, -0.42],
      [-0.39, 0.4, -0.42],
      [0.0, 0.64, -0.42],
      [0.39, 0.96, -0.42],
      [0.78, 1.32, -0.42],
    ],
    pulses: [
      { a: [-0.78, 0.92, -0.42], b: [-0.78, -0.02, -0.42], speed: 0.65 },
      { a: [0.0, 0.92, -0.42], b: [0.0, 0.5, -0.42], speed: 0.8 },
      { a: [0.78, 1.32, -0.42], b: [-0.54, 0.18, 0.38], speed: 0.5 },
    ],
  },
};

function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function rotatePoint(p, rx, ry) {
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = p[0] * cy + p[2] * sy;
  const z1 = -p[0] * sy + p[2] * cy;

  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = p[1] * cx - z1 * sx;
  const z2 = p[1] * sx + z1 * cx;

  return [x1, y2, z2];
}

function shadeFace(normal, tone) {
  const keyLight = normalize([0.52, 0.78, 0.85]);
  const rimLight = normalize([-0.72, -0.22, -0.45]);
  const ndl = Math.max(0, dot(normal, keyLight));
  const rim = Math.max(0, dot(normal, rimLight));

  if (tone === 'bright') {
    const lum = Math.round(196 + ndl * 59);
    return {
      fill: `rgb(${lum}, ${lum}, ${lum})`,
      stroke: 'rgba(255, 255, 255, 0.95)',
    };
  }
  if (tone === 'light') {
    const lum = Math.round(92 + ndl * 114 + rim * 24);
    return {
      fill: `rgb(${lum}, ${lum}, ${lum})`,
      stroke: 'rgba(255, 255, 255, 0.58)',
    };
  }
  if (tone === 'mid') {
    const lum = Math.round(44 + ndl * 72 + rim * 20);
    return {
      fill: `rgb(${lum}, ${lum}, ${lum})`,
      stroke: 'rgba(255, 255, 255, 0.38)',
    };
  }
  const lum = Math.round(16 + ndl * 34 + rim * 16);
  return {
    fill: `rgb(${lum}, ${lum}, ${lum})`,
    stroke: 'rgba(255, 255, 255, 0.3)',
  };
}

// Helper to map normalized [-1..1] front-face coordinates onto a 3D box's front plane
function mapFacePoint(box, offset, u, vCoord) {
  return [
    box.cx + offset[0] + u * (box.sx * 0.5),
    box.cy + offset[1] + vCoord * (box.sy * 0.5),
    box.cz + offset[2] + box.sz * 0.5 + 0.006,
  ];
}

function initHero3DCanvas() {
  const stage = document.querySelector('[data-monolith-stage]');
  const canvas = stage?.querySelector('[data-sculpture-canvas]');
  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const buttons = stage.querySelectorAll('[data-pillar-btn]');
  const explodeBtn = stage.querySelector('[data-explode-btn]');
  const coordReadout = stage.querySelector('[data-coord-readout]');
  const specReadout = stage.querySelector('[data-spec-readout]');

  let currentKey = stage.dataset.defaultPillar || 'web';
  if (!SCULPTURES[currentKey]) currentKey = 'web';

  // Motion-driven reactive 3D camera, explode state, tactile grab & morph springs
  const mvRotX = motionValue(SCULPTURES[currentKey].camera.rx);
  const mvRotY = motionValue(SCULPTURES[currentKey].camera.ry);
  const mvScale = motionValue(reducedMotion.matches ? 1 : 0.86);
  const mvGrabScale = motionValue(1);
  const mvExplode = motionValue(0);
  const mvScrollTwist = motionValue(0);

  let isExploded = false;
  let isDragging = false;
  let isHovering = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let touchAxis = null; // 'x' | 'y' | null
  let lastPointerX = 0;
  let lastPointerY = 0;

  // Fluid physical inertia + critically-damped hover & drag targets
  let dragTargetX = SCULPTURES[currentKey].camera.rx;
  let dragTargetY = SCULPTURES[currentKey].camera.ry;
  let velX = 0;
  let velY = 0;
  let hoverTargetX = 0;
  let hoverTargetY = 0;
  let hoverX = 0;
  let hoverY = 0;
  let hoverBreath = 0;
  let idleBlend = 1;
  let idleYaw = 0;
  let clock = 0;
  let lastFrameTime = performance.now();
  let width = 0;
  let height = 0;
  let rotXAnim = null;
  let rotYAnim = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function project(pt, fov, viewerDist, cx, cy, scaleFactor) {
    const denom = Math.max(1.2, viewerDist - pt[2]);
    const k = (fov * scaleFactor) / denom;
    return [cx + pt[0] * k, cy - pt[1] * k, pt[2]];
  }

  function render(now) {
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    if (!reducedMotion.matches && !document.hidden) {
      clock += dt;

      // Smooth frame-rate-independent exponential damping
      const followRate = 1 - Math.exp(-18 * dt);
      const hoverRate = 1 - Math.exp(-9 * dt);
      const breathTarget = isDragging ? 0.24 : isHovering ? 0.14 : 0;
      hoverBreath += (breathTarget - hoverBreath) * (1 - Math.exp(-7 * dt));

      hoverX += (hoverTargetX - hoverX) * hoverRate;
      hoverY += (hoverTargetY - hoverY) * hoverRate;

      if (isDragging) {
        // Silky spring-like follow behind cursor (never jittery or stiff)
        const curX = mvRotX.get();
        const curY = mvRotY.get();
        mvRotX.set(curX + (dragTargetX - curX) * followRate);
        mvRotY.set(curY + (dragTargetY - curY) * followRate);
        idleBlend = 0;
      } else {
        // Free physical coasting momentum after flick & release
        const speed = Math.hypot(velX, velY);
        if (speed > 0.0004) {
          const nextY = mvRotY.get() + velY * dt * 60;
          const nextX = Math.max(-1.05, Math.min(0.68, mvRotX.get() + velX * dt * 60));
          mvRotY.set(nextY);
          mvRotX.set(nextX);
          const frictionY = Math.pow(0.14, dt);
          const frictionX = Math.pow(0.06, dt);
          velY *= frictionY;
          velX *= frictionX;
        } else {
          velX = 0;
          velY = 0;
        }

        // Smoothly ramp ambient turntable rotation back in once user stops interacting
        const targetIdle = isHovering ? 0.18 : 1;
        idleBlend += (targetIdle - idleBlend) * (1 - Math.exp(-2.4 * dt));
        idleYaw += dt * 0.24 * idleBlend;
      }
    }

    ctx.clearRect(0, 0, width, height);

    const sculpture = SCULPTURES[currentKey];
    const rx = mvRotX.get() + hoverX;
    const ry = mvRotY.get() + hoverY + idleYaw + mvScrollTwist.get();
    const scaleFactor = mvScale.get() * mvGrabScale.get();
    const explodeAmount = Math.min(1.15, mvExplode.get() + (isExploded ? 0 : hoverBreath));

    const cx = width * 0.5;
    const cy = height * 0.51;
    // Scale safely against both width and height so compact phones & wide tablets never clip
    const baseSize = Math.min(width * 0.82, height);
    const fov = baseSize * 1.44;
    const viewerDist = 5.6;

    // 1. Subtle studio soft ground glow + perspective architectural grid
    const floorY = -1.32;
    const floorOrigin = project(rotatePoint([0, floorY, 0], rx, ry), fov, viewerDist, cx, cy, scaleFactor);
    const halo = ctx.createRadialGradient(floorOrigin[0], floorOrigin[1], 4, floorOrigin[0], floorOrigin[1], baseSize * 0.42);
    halo.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
    halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    const gridSteps = 5;
    const gridSpan = 2.15;
    for (let i = -gridSteps; i <= gridSteps; i++) {
      const t = (i / gridSteps) * gridSpan;
      const a1 = project(rotatePoint([t, floorY, -gridSpan], rx, ry), fov, viewerDist, cx, cy, scaleFactor);
      const a2 = project(rotatePoint([t, floorY, gridSpan], rx, ry), fov, viewerDist, cx, cy, scaleFactor);
      ctx.beginPath();
      ctx.moveTo(a1[0], a1[1]);
      ctx.lineTo(a2[0], a2[1]);
      ctx.stroke();

      const b1 = project(rotatePoint([-gridSpan, floorY, t], rx, ry), fov, viewerDist, cx, cy, scaleFactor);
      const b2 = project(rotatePoint([gridSpan, floorY, t], rx, ry), fov, viewerDist, cx, cy, scaleFactor);
      ctx.beginPath();
      ctx.moveTo(b1[0], b1[1]);
      ctx.lineTo(b2[0], b2[1]);
      ctx.stroke();
    }

    // Precision orbital floor ring + animated signal arc
    const ringPts = 48;
    ctx.beginPath();
    for (let i = 0; i <= ringPts; i++) {
      const a = (i / ringPts) * Math.PI * 2;
      const p3 = rotatePoint([Math.cos(a) * sculpture.ringRadius, sculpture.ringY, Math.sin(a) * sculpture.ringRadius], rx, ry);
      const p2 = project(p3, fov, viewerDist, cx, cy, scaleFactor);
      if (i === 0) ctx.moveTo(p2[0], p2[1]);
      else ctx.lineTo(p2[0], p2[1]);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.setLineDash([3, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Travelling bright orbital arc on the perimeter ring
    const arcStart = clock * 0.7;
    ctx.beginPath();
    for (let i = 0; i <= 14; i++) {
      const a = arcStart + (i / 14) * 0.85;
      const p3 = rotatePoint([Math.cos(a) * sculpture.ringRadius, sculpture.ringY, Math.sin(a) * sculpture.ringRadius], rx, ry);
      const p2 = project(p3, fov, viewerDist, cx, cy, scaleFactor);
      if (i === 0) ctx.moveTo(p2[0], p2[1]);
      else ctx.lineTo(p2[0], p2[1]);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // 2. Collect all sculpted polygons, exploded-view connectors, and front-face decals
    const drawList = [];

    for (let bi = 0; bi < sculpture.boxes.length; bi++) {
      const box = sculpture.boxes[bi];
      const bobY = reducedMotion.matches ? 0 : Math.sin(clock * 1.4 + box.bobPhase) * 0.032;
      const offset = [
        box.explode[0] * explodeAmount,
        box.explode[1] * explodeAmount + bobY,
        box.explode[2] * explodeAmount,
      ];

      // Optional dashed blueprint elevation connectors when layers separate
      if (box.connectors && box.connectors.length) {
        for (const anchor of box.connectors) {
          const from = rotatePoint([box.cx + offset[0], box.cy + offset[1], box.cz + offset[2]], rx, ry);
          const to = rotatePoint(anchor, rx, ry);
          const pFrom = project(from, fov, viewerDist, cx, cy, scaleFactor);
          const pTo = project(to, fov, viewerDist, cx, cy, scaleFactor);
          drawList.push({
            kind: 'connector',
            avgZ: (from[2] + to[2]) * 0.5 - 0.15,
            pFrom,
            pTo,
          });
        }
      }

      const transformed = box.v.map((pt) =>
        rotatePoint([pt[0] + offset[0], pt[1] + offset[1], pt[2] + offset[2]], rx, ry)
      );

      for (let fi = 0; fi < box.faces.length; fi++) {
        const f = box.faces[fi];
        const p0 = transformed[f[0]];
        const p1 = transformed[f[1]];
        const p2 = transformed[f[2]];
        const p3 = transformed[f[3]];

        const e1 = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]];
        const e2 = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]];
        const normal = normalize(cross(e1, e2));

        if (!box.wire) {
          const faceCenter = [
            (p0[0] + p1[0] + p2[0] + p3[0]) * 0.25,
            (p0[1] + p1[1] + p2[1] + p3[1]) * 0.25,
            (p0[2] + p1[2] + p2[2] + p3[2]) * 0.25,
          ];
          const toCam = [-faceCenter[0], -faceCenter[1], viewerDist - faceCenter[2]];
          if (dot(normal, toCam) <= 0) continue;
        }

        const avgZ = (p0[2] + p1[2] + p2[2] + p3[2]) * 0.25;
        const pts2d = [
          project(p0, fov, viewerDist, cx, cy, scaleFactor),
          project(p1, fov, viewerDist, cx, cy, scaleFactor),
          project(p2, fov, viewerDist, cx, cy, scaleFactor),
          project(p3, fov, viewerDist, cx, cy, scaleFactor),
        ];

        // Attach 3D-projected front-face UI micro-details directly to face 0 (+Z)
        const decals = fi === 0 && box.decals.length ? { box, offset, items: box.decals } : null;

        drawList.push({
          kind: 'face',
          avgZ,
          pts2d,
          normal,
          tone: box.tone,
          wire: box.wire,
          decals,
        });
      }
    }

    // Painter's algorithm: far -> near
    drawList.sort((a, b) => a.avgZ - b.avgZ);

    for (const item of drawList) {
      if (item.kind === 'connector') {
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.18 + explodeAmount * 0.34})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(item.pFrom[0], item.pFrom[1]);
        ctx.lineTo(item.pTo[0], item.pTo[1]);
        ctx.stroke();
        ctx.restore();
        continue;
      }

      ctx.beginPath();
      ctx.moveTo(item.pts2d[0][0], item.pts2d[0][1]);
      ctx.lineTo(item.pts2d[1][0], item.pts2d[1][1]);
      ctx.lineTo(item.pts2d[2][0], item.pts2d[2][1]);
      ctx.lineTo(item.pts2d[3][0], item.pts2d[3][1]);
      ctx.closePath();

      if (item.wire) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      } else {
        const { fill, stroke } = shadeFace(item.normal, item.tone);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // Render crisp 3D-projected UI decals onto visible front face
      if (item.decals) {
        const { box, offset, items } = item.decals;
        for (const d of items) {
          if (d.type === 'rect') {
            const c0 = project(rotatePoint(mapFacePoint(box, offset, d.x, d.y), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            const c1 = project(rotatePoint(mapFacePoint(box, offset, d.x + d.w, d.y), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            const c2 = project(rotatePoint(mapFacePoint(box, offset, d.x + d.w, d.y + d.h), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            const c3 = project(rotatePoint(mapFacePoint(box, offset, d.x, d.y + d.h), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            ctx.beginPath();
            ctx.moveTo(c0[0], c0[1]);
            ctx.lineTo(c1[0], c1[1]);
            ctx.lineTo(c2[0], c2[1]);
            ctx.lineTo(c3[0], c3[1]);
            ctx.closePath();
            if (d.fill && d.fill !== 'transparent') {
              ctx.fillStyle = d.fill;
              ctx.fill();
            }
            if (d.stroke) {
              ctx.strokeStyle = d.stroke;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          } else if (d.type === 'line') {
            const a = project(rotatePoint(mapFacePoint(box, offset, d.x1, d.y1), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            const b = project(rotatePoint(mapFacePoint(box, offset, d.x2, d.y2), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            ctx.beginPath();
            ctx.moveTo(a[0], a[1]);
            ctx.lineTo(b[0], b[1]);
            ctx.strokeStyle = d.stroke || 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
          } else if (d.type === 'dot') {
            const p = project(rotatePoint(mapFacePoint(box, offset, d.x, d.y), rx, ry), fov, viewerDist, cx, cy, scaleFactor);
            ctx.beginPath();
            ctx.arc(p[0], p[1], d.r || 2.5, 0, Math.PI * 2);
            ctx.fillStyle = d.fill || '#ffffff';
            ctx.fill();
          }
        }
      }
    }

    // 3. Optional 3D floating trendline curve (SaaS mode)
    if (sculpture.trendline) {
      const projected = sculpture.trendline.map((pt, idx) => {
        const lifted = [
          pt[0],
          pt[1] + explodeAmount * (0.08 + idx * 0.06) + (reducedMotion.matches ? 0 : Math.sin(clock * 1.4 + idx * 0.7) * 0.03),
          pt[2] - explodeAmount * 0.16,
        ];
        return project(rotatePoint(lifted, rx, ry), fov, viewerDist, cx, cy, scaleFactor);
      });

      ctx.save();
      ctx.beginPath();
      projected.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      });
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p[0], p[1], 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#000000';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });
      ctx.restore();
    }

    // 4. Animated 3D signal data packets flowing along structural paths
    if (sculpture.pulses && !reducedMotion.matches) {
      ctx.save();
      for (let i = 0; i < sculpture.pulses.length; i++) {
        const pulse = sculpture.pulses[i];
        const t = (clock * pulse.speed + i * 0.37) % 1;
        const pa = project(rotatePoint(pulse.a, rx, ry), fov, viewerDist, cx, cy, scaleFactor);
        const pb = project(rotatePoint(pulse.b, rx, ry), fov, viewerDist, cx, cy, scaleFactor);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
        ctx.setLineDash([]);

        const px = pulse.a[0] + (pulse.b[0] - pulse.a[0]) * t;
        const py = pulse.a[1] + (pulse.b[1] - pulse.a[1]) * t;
        const pz = pulse.a[2] + (pulse.b[2] - pulse.a[2]) * t;
        const p2 = project(rotatePoint([px, py, pz], rx, ry), fov, viewerDist, cx, cy, scaleFactor);
        ctx.beginPath();
        ctx.arc(p2[0], p2[1], 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Crisp perimeter calibration ticks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + ry * 0.35;
      const p3 = rotatePoint([Math.cos(a) * sculpture.ringRadius, sculpture.ringY, Math.sin(a) * sculpture.ringRadius], rx, ry);
      const p2 = project(p3, fov, viewerDist, cx, cy, scaleFactor);
      const r = p3[2] > 0 ? 2 : 1.1;
      ctx.beginPath();
      ctx.arc(p2[0], p2[1], r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion.matches) {
      requestAnimationFrame(render);
    }
  }

  function stopRotationSprings() {
    if (rotXAnim && typeof rotXAnim.stop === 'function') rotXAnim.stop();
    if (rotYAnim && typeof rotYAnim.stop === 'function') rotYAnim.stop();
    rotXAnim = null;
    rotYAnim = null;
  }

  function setSculpture(key, immediate = false) {
    if (!SCULPTURES[key]) return;
    currentKey = key;
    const target = SCULPTURES[key];

    buttons.forEach((btn) => {
      const active = btn.dataset.pillarBtn === key;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    });

    if (coordReadout) coordReadout.textContent = target.coords;
    if (specReadout) specReadout.textContent = target.spec;

    stopRotationSprings();
    velX = 0;
    velY = 0;

    if (immediate || reducedMotion.matches) {
      mvRotX.set(target.camera.rx);
      mvRotY.set(target.camera.ry);
      dragTargetX = target.camera.rx;
      dragTargetY = target.camera.ry;
      mvScale.set(1);
      idleYaw = 0;
      render(performance.now());
      return;
    }

    // Absorb accumulated idleYaw into mvRotY so transitions never jump
    const currentY = mvRotY.get() + idleYaw;
    mvRotY.set(currentY);
    idleYaw = 0;

    // Lively spring flourish into the selected model's angle
    animate(mvScale, [0.88, 1], { type: spring, stiffness: 200, damping: 16, mass: 0.85 });
    rotXAnim = animate(mvRotX, target.camera.rx, { type: spring, stiffness: 150, damping: 16, mass: 0.9 });
    rotYAnim = animate(mvRotY, target.camera.ry, { type: spring, stiffness: 135, damping: 16, mass: 0.9 });
    dragTargetX = target.camera.rx;
    dragTargetY = target.camera.ry;
  }

  function toggleExplode() {
    isExploded = !isExploded;
    if (explodeBtn) {
      explodeBtn.setAttribute('aria-pressed', String(isExploded));
      explodeBtn.classList.toggle('is-active', isExploded);
      explodeBtn.textContent = isExploded ? 'Assemble' : 'Explode view';
    }
    if (reducedMotion.matches) {
      mvExplode.set(isExploded ? 1 : 0);
      render(performance.now());
      return;
    }
    animate(mvExplode, isExploded ? 1 : 0, { type: spring, stiffness: 185, damping: 14, mass: 0.85 });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setSculpture(btn.dataset.pillarBtn));
  });

  if (explodeBtn) {
    explodeBtn.addEventListener('click', toggleExplode);
  }

  // Fluid drag-to-orbit with physical momentum + horizontal touch spin + expressive hover tilt
  canvas.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    isHovering = true;
  });

  canvas.addEventListener('pointerdown', (event) => {
    stopRotationSprings();
    // Fold idleYaw & hover offsets seamlessly into base rotation so grab has zero jump
    const baseY = mvRotY.get() + idleYaw + hoverY;
    const baseX = mvRotX.get() + hoverX;
    mvRotY.set(baseY);
    mvRotX.set(baseX);
    idleYaw = 0;
    hoverX = 0;
    hoverY = 0;
    hoverTargetX = 0;
    hoverTargetY = 0;

    dragTargetX = baseX;
    dragTargetY = baseY;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    velX = 0;
    velY = 0;
    touchAxis = event.pointerType === 'touch' ? null : 'x';

    if (event.pointerType !== 'touch') {
      isDragging = true;
      canvas.setPointerCapture(event.pointerId);
      if (!reducedMotion.matches) {
        animate(mvGrabScale, 1.045, { type: spring, stiffness: 320, damping: 22 });
      }
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') {
      if (touchAxis === 'y') return;
      const dx = event.clientX - lastPointerX;
      const dy = event.clientY - lastPointerY;
      if (touchAxis === null) {
        const totalDx = Math.abs(event.clientX - dragStartX);
        const totalDy = Math.abs(event.clientY - dragStartY);
        if (totalDx < 6 && totalDy < 6) return;
        touchAxis = totalDx >= totalDy ? 'x' : 'y';
        if (touchAxis === 'y') return;
        isDragging = true;
      }
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
      const stepY = dx * 0.015;
      dragTargetY += stepY;
      velY = velY * 0.5 + stepY * 0.5;
      return;
    }

    if (isDragging) {
      const dx = event.clientX - lastPointerX;
      const dy = event.clientY - lastPointerY;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;

      const stepY = dx * 0.0145;
      const stepX = -dy * 0.011;
      dragTargetY += stepY;
      dragTargetX = Math.max(-1.05, Math.min(0.68, dragTargetX + stepX));

      // Exponentially smoothed release velocity for silky flick coasting
      velY = velY * 0.45 + stepY * 0.55;
      velX = velX * 0.45 + stepX * 0.55;
      return;
    }

    if (reducedMotion.matches) return;
    isHovering = true;
    const rect = canvas.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    hoverTargetY = nx * 0.42;
    hoverTargetX = -ny * 0.28;
  });

  function endDrag() {
    touchAxis = null;
    if (!isDragging) return;
    isDragging = false;
    if (!reducedMotion.matches) {
      animate(mvGrabScale, 1, { type: spring, stiffness: 260, damping: 20 });
    }
    // Clamp release inertia to a comfortable max spin speed
    velY = Math.max(-0.22, Math.min(0.22, velY));
    velX = Math.max(-0.12, Math.min(0.12, velX));
  }

  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => {
    isHovering = false;
    hoverTargetX = 0;
    hoverTargetY = 0;
    endDrag();
  });

  // Double-click canvas to toggle exploded layers smoothly
  canvas.addEventListener('dblclick', () => {
    toggleExplode();
  });

  // Initial pose
  setSculpture(currentKey, true);

  if (reducedMotion.matches) return;

  // Orchestrated Motion page-load entrance
  animate(mvScale, [0.85, 1], { type: spring, stiffness: 150, damping: 20 });

  // Scroll-linked 3D orbital twist via Motion scroll()
  const hero = document.querySelector('.hero, .service-detail-hero');
  if (hero) {
    scroll(
      (progress) => {
        mvScrollTwist.set(progress * 0.9);
      },
      {
        target: hero,
        offset: ['start start', 'end start'],
      }
    );
  }

  requestAnimationFrame(render);
}

function initScrollEffects() {
  if (reducedMotion.matches) return;

  const progressBar = document.querySelector('[data-scroll-progress]');
  if (progressBar) {
    scroll(animate(progressBar, { scaleX: [0, 1] }));
  }

  const processList = document.querySelector('[data-process-grid]');
  if (processList) {
    const items = processList.querySelectorAll('[data-process-step]');
    inView(
      processList,
      () => {
        animate(
          items,
          { opacity: [0.35, 1], y: [16, 0] },
          { delay: stagger(0.08), duration: 0.5, ease: [0.22, 1, 0.36, 1] }
        );
      },
      { amount: 0.2 }
    );
  }

  const cards = document.querySelectorAll('[data-concept-card]');
  cards.forEach((card) => {
    const frame = card.querySelector('.mock');
    if (!frame) return;
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      animate(frame, { y: -4 }, { type: spring, stiffness: 260, damping: 24 });
    });
    card.addEventListener('pointerleave', () => {
      animate(frame, { y: 0 }, { type: spring, stiffness: 240, damping: 24 });
    });
  });
}

function boot() {
  initHero3DCanvas();
  initScrollEffects();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
