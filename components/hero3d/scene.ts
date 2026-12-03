// Plain three.js (no React renderer) so the chunk stays small. Loaded lazily by Hero3D after first paint.
// Budget-phone rules: ~15 meshes, no shadow maps (a gradient plane fakes the floor shadow), capped pixel
// ratio, render loop only while the canvas is on screen and the tab is visible, static frame for
// reduced motion.

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const C = {
  ink: "#111318",
  inkBody: "#1B1E25",
  paper: "#F7F6F2",
  white: "#FFFFFF",
  line: "#E4E2DC",
  muted: "#5D6370",
  accent: "#1F5EFF",
  accentInk: "#1747C6",
  wash: "#EAF0FF",
  green: "#12A150",
};

const MENU = [
  { name: "Masala Dosa", price: 90 },
  { name: "Filter Coffee", price: 40 },
  { name: "Idli (2 pcs)", price: 50 },
  { name: "Veg Biryani", price: 160 },
  { name: "Parotta", price: 30 },
  { name: "Lime Soda", price: 45 },
];
const SEQUENCE = [0, 1, 3, 1, 5]; // items tapped in order, then Pay
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

type Opts = { reducedMotion: boolean; coarse: boolean; onReady?: () => void };

export function createHeroScene(container: HTMLElement, { reducedMotion, coarse, onReady }: Opts) {
  const font = getComputedStyle(container).fontFamily || "system-ui, sans-serif";

  const renderer = new THREE.WebGLRenderer({
    antialias: window.devicePixelRatio < 2,
    alpha: true,
    powerPreference: "default",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9dde6, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9db6ff, 1.1);
  rim.position.set(-4, 1.5, 2);
  scene.add(rim);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);
  const mat = (color: string, roughness = 0.55, metalness = 0.05) =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  const box = (w: number, h: number, d: number, r: number, m: THREE.Material) =>
    new THREE.Mesh(track(new RoundedBoxGeometry(w, h, d, 3, r)), m);

  const canvasTex = (w: number, h: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const tex = track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { ctx: canvas.getContext("2d")!, tex };
  };
  const screenMat = (tex: THREE.Texture) => track(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));

  const rig = new THREE.Group();
  scene.add(rig);

  // ---------- POS terminal ----------
  const terminal = new THREE.Group();
  rig.add(terminal);
  const dark = mat(C.inkBody, 0.45, 0.15);
  const base = box(2.2, 0.26, 1.45, 0.12, dark);
  base.position.set(0, -1.12, 0.05);
  const neck = box(0.5, 0.95, 0.28, 0.08, dark);
  neck.position.set(0, -0.62, -0.32);
  neck.rotation.x = -0.12;
  const screenBody = box(2.9, 1.95, 0.14, 0.09, dark);
  screenBody.position.set(0, 0.36, -0.2);
  screenBody.rotation.x = -0.16;
  terminal.add(base, neck, screenBody);

  const pos = canvasTex(1024, 640);
  const display = new THREE.Mesh(track(new THREE.PlaneGeometry(2.74, 1.71)), screenMat(pos.tex));
  display.position.z = 0.076;
  screenBody.add(display);

  // ---------- receipt printer + paper ----------
  const printer = new THREE.Group();
  printer.position.set(1.95, -0.98, 0.42);
  printer.rotation.y = -0.35;
  rig.add(printer);
  const printerBody = box(0.95, 0.55, 0.85, 0.12, mat(C.white, 0.6));
  const slot = new THREE.Mesh(track(new THREE.PlaneGeometry(0.7, 0.06)), mat(C.ink, 0.8));
  slot.rotation.x = -Math.PI / 2;
  slot.position.set(0, 0.276, -0.05);
  const led = new THREE.Mesh(track(new THREE.CircleGeometry(0.035, 16)), track(new THREE.MeshBasicMaterial({ color: C.green })));
  led.position.set(0.32, 0.12, 0.426);
  printer.add(printerBody, slot, led);

  const receipt = canvasTex(256, 512);
  const paperH = 1.3;
  const paperMat = track(new THREE.MeshBasicMaterial({ map: receipt.tex, toneMapped: false, transparent: true, side: THREE.DoubleSide }));
  const paperGeo = track(new THREE.PlaneGeometry(0.62, paperH));
  paperGeo.translate(0, paperH / 2, 0); // origin at the slot
  const paper = new THREE.Mesh(paperGeo, paperMat);
  paper.rotation.x = -0.08;
  paper.position.set(0, 0.27, -0.05);
  printer.add(paper);
  // show only the top `amount` of the receipt, so it reads as paper feeding out, not stretching
  const setPaper = (amount: number) => {
    const a = Math.max(0.001, Math.min(1, amount));
    paper.scale.y = a;
    receipt.tex.repeat.set(1, a);
    receipt.tex.offset.set(0, 1 - a);
    paper.visible = amount > 0.002;
  };
  setPaper(0);

  // ---------- phone with QR menu ----------
  const phone = box(0.84, 1.66, 0.09, 0.11, mat(C.ink, 0.35, 0.2));
  phone.position.set(-2.1, -0.32, 0.75);
  phone.rotation.set(-0.08, 0.42, 0.06);
  rig.add(phone);
  const menu = canvasTex(384, 768);
  const phoneScreen = new THREE.Mesh(track(new THREE.PlaneGeometry(0.76, 1.52)), screenMat(menu.tex));
  phoneScreen.position.z = 0.047;
  phone.add(phoneScreen);

  // ---------- sales chart plate ----------
  const chart = new THREE.Group();
  chart.position.set(1.75, 1.42, -0.85);
  chart.rotation.set(0.35, -0.45, 0);
  rig.add(chart);
  chart.add(box(1.25, 0.07, 0.75, 0.03, mat(C.white, 0.7)));
  const barMats = [mat(C.wash, 0.6), mat("#B9CCFF", 0.6), mat("#7FA0FF", 0.5), mat(C.accent, 0.45)];
  const bars = barMats.map((m, i) => {
    const g = track(new THREE.BoxGeometry(0.17, 1, 0.17));
    g.translate(0, 0.5, 0); // grow from the plate
    const b = new THREE.Mesh(g, m);
    b.position.set(-0.42 + i * 0.28, 0.035, 0);
    chart.add(b);
    return b;
  });

  // ---------- rupee token ----------
  const coinFace = canvasTex(256, 256);
  {
    const g = coinFace.ctx;
    g.fillStyle = C.accent;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = C.white;
    g.font = `600 150px ${font}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("₹", 128, 136);
    coinFace.tex.needsUpdate = true;
  }
  const coinSide = mat(C.accentInk, 0.35, 0.3);
  // a flat disc carries the face so the glyph is never rotated by cylinder cap UVs
  const coin = new THREE.Mesh(track(new THREE.CylinderGeometry(0.34, 0.34, 0.08, 40)), coinSide);
  coin.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(
    track(new THREE.CircleGeometry(0.33, 40)),
    track(new THREE.MeshStandardMaterial({ map: coinFace.tex, roughness: 0.35, metalness: 0.2 })),
  );
  face.position.z = 0.041;
  const coinRig = new THREE.Group();
  coinRig.position.set(-1.8, 1.4, 0.25);
  coinRig.add(coin, face);
  rig.add(coinRig);

  // ---------- soft floor shadow ----------
  const shadow = canvasTex(256, 256);
  {
    // square canvas, radius = half width: fully transparent at every edge, so no visible rectangle
    const g = shadow.ctx;
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(17,19,24,0.30)");
    grd.addColorStop(0.55, "rgba(17,19,24,0.12)");
    grd.addColorStop(1, "rgba(17,19,24,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    shadow.tex.needsUpdate = true;
  }
  const floor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(6.4, 2.6)),
    track(new THREE.MeshBasicMaterial({ map: shadow.tex, transparent: true, depthWrite: false })),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.27, 0.2);
  rig.add(floor);

  // ---------- canvas UI drawing ----------
  const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  };

  const drawPos = (order: number[], tapped: number, paid: boolean) => {
    const g = pos.ctx;
    const W = 1024, H = 640;
    g.fillStyle = C.paper;
    g.fillRect(0, 0, W, H);
    // header
    g.fillStyle = C.ink;
    g.fillRect(0, 0, W, 64);
    g.fillStyle = C.white;
    g.font = `600 26px ${font}`;
    g.textBaseline = "middle";
    g.fillText("Counter 1 · Dine-in", 36, 33);
    g.fillStyle = "#7BE0A6";
    g.font = `500 22px ${font}`;
    g.textAlign = "right";
    g.fillText("● Online", W - 28, 33);
    g.textAlign = "left";
    // item tiles
    const tw = 186, th = 118, gap = 16, ox = 24, oy = 88;
    MENU.forEach((m, i) => {
      const x = ox + (i % 3) * (tw + gap);
      const y = oy + Math.floor(i / 3) * (th + gap);
      const on = i === tapped;
      g.fillStyle = on ? C.accent : C.white;
      rr(g, x, y, tw, th, 16);
      g.fill();
      if (!on) {
        g.strokeStyle = C.line;
        g.lineWidth = 2;
        g.stroke();
      }
      g.fillStyle = on ? C.white : C.ink;
      g.font = `600 24px ${font}`;
      g.fillText(m.name, x + 18, y + 40);
      g.fillStyle = on ? "rgba(255,255,255,0.85)" : C.muted;
      g.font = `500 22px ${font}`;
      g.fillText(inr(m.price), x + 18, y + 82);
    });
    // category chips
    ["Tiffin", "Meals", "Drinks"].forEach((c, i) => {
      const x = ox + i * 128, y = 372;
      g.fillStyle = i === 0 ? C.ink : C.white;
      rr(g, x, y, 116, 48, 24);
      g.fill();
      if (i) {
        g.strokeStyle = C.line;
        g.stroke();
      }
      g.fillStyle = i === 0 ? C.white : C.ink;
      g.font = `500 22px ${font}`;
      g.fillText(c, x + 26, y + 25);
    });
    // bottom stats strip
    g.fillStyle = C.white;
    rr(g, ox, 446, 3 * tw + 2 * gap, 170, 16);
    g.fill();
    g.strokeStyle = C.line;
    g.stroke();
    g.fillStyle = C.muted;
    g.font = `500 20px ${font}`;
    g.fillText("Today's sales", ox + 22, 484);
    g.fillStyle = C.ink;
    g.font = `600 44px ${font}`;
    g.fillText(inr(18240 + order.length * 85), ox + 22, 540);
    for (let i = 0; i < 9; i++) {
      const h = 22 + ((i * 37) % 60) + (i === 8 ? order.length * 6 : 0);
      g.fillStyle = i === 8 ? C.accent : "#C9D6FF";
      rr(g, ox + 300 + i * 28, 590 - h, 18, h, 5);
      g.fill();
    }
    // order panel
    const px = 640, pw = W - px - 24;
    g.fillStyle = C.white;
    rr(g, px, 88, pw, 528, 18);
    g.fill();
    g.strokeStyle = C.line;
    g.stroke();
    g.fillStyle = C.ink;
    g.font = `600 26px ${font}`;
    g.fillText(paid ? "Order #1042" : "Order #1043", px + 22, 126);
    const counts = new Map<number, number>();
    order.forEach((i) => counts.set(i, (counts.get(i) || 0) + 1));
    let y = 176;
    g.font = `500 22px ${font}`;
    counts.forEach((q, i) => {
      g.fillStyle = C.ink;
      g.textAlign = "left";
      g.fillText(`${q} × ${MENU[i].name}`, px + 22, y);
      g.textAlign = "right";
      g.fillText(inr(q * MENU[i].price), px + pw - 22, y);
      y += 40;
    });
    g.textAlign = "left";
    if (!order.length) {
      g.fillStyle = C.muted;
      g.fillText("Tap items to add", px + 22, 176);
    }
    const sub = order.reduce((s, i) => s + MENU[i].price, 0);
    const total = Math.round(sub * 1.05);
    g.strokeStyle = C.line;
    g.beginPath();
    g.moveTo(px + 22, 480);
    g.lineTo(px + pw - 22, 480);
    g.stroke();
    g.fillStyle = C.muted;
    g.font = `500 21px ${font}`;
    g.fillText("Total incl. GST", px + 22, 512);
    g.fillStyle = C.ink;
    g.font = `600 30px ${font}`;
    g.textAlign = "right";
    g.fillText(inr(total), px + pw - 22, 512);
    g.textAlign = "center";
    g.fillStyle = paid ? C.green : C.accent;
    rr(g, px + 22, 540, pw - 44, 58, 14);
    g.fill();
    g.fillStyle = C.white;
    g.font = `600 24px ${font}`;
    g.fillText(paid ? "Paid · printing bill" : `Pay ${inr(total)}`, px + pw / 2, 570);
    g.textAlign = "left";
    pos.tex.needsUpdate = true;
    return { total, counts };
  };

  const drawReceipt = (counts: Map<number, number>, total: number) => {
    const g = receipt.ctx;
    g.clearRect(0, 0, 256, 512);
    g.fillStyle = C.white;
    g.fillRect(0, 0, 256, 512);
    g.fillStyle = C.ink;
    g.textAlign = "center";
    g.font = `600 22px ${font}`;
    g.fillText("Kaapi & Tiffin", 128, 40);
    g.font = `400 14px ${font}`;
    g.fillStyle = C.muted;
    g.fillText("Order #1042 · Table 4", 128, 64);
    g.setLineDash([4, 4]);
    g.strokeStyle = "#BBB";
    g.beginPath();
    g.moveTo(16, 84);
    g.lineTo(240, 84);
    g.stroke();
    g.textAlign = "left";
    g.font = `500 15px ${font}`;
    let y = 112;
    counts.forEach((q, i) => {
      g.fillStyle = C.ink;
      g.textAlign = "left";
      g.fillText(`${q} × ${MENU[i].name}`, 16, y);
      g.textAlign = "right";
      g.fillText(inr(q * MENU[i].price), 240, y);
      y += 26;
    });
    g.beginPath();
    g.moveTo(16, y);
    g.lineTo(240, y);
    g.stroke();
    g.setLineDash([]);
    g.textAlign = "left";
    g.font = `600 18px ${font}`;
    g.fillText("Total", 16, y + 32);
    g.textAlign = "right";
    g.fillText(inr(total), 240, y + 32);
    g.textAlign = "center";
    g.font = `400 13px ${font}`;
    g.fillStyle = C.muted;
    g.fillText("Thank you, visit again", 128, y + 68);
    // barcode
    for (let i = 0; i < 46; i++) {
      g.fillStyle = C.ink;
      const w = (i * 7) % 3 === 0 ? 3 : 1.5;
      g.fillRect(36 + i * 4, y + 90, w, 40);
    }
    receipt.tex.needsUpdate = true;
  };

  const drawMenu = (highlight: number) => {
    const g = menu.ctx;
    const W = 384, H = 768;
    g.fillStyle = C.paper;
    g.fillRect(0, 0, W, H);
    g.fillStyle = C.ink;
    g.fillRect(0, 0, W, 150);
    g.fillStyle = C.white;
    g.font = `600 30px ${font}`;
    g.fillText("Kaapi & Tiffin", 26, 78);
    g.fillStyle = "rgba(255,255,255,0.7)";
    g.font = `400 18px ${font}`;
    g.fillText("Table 4 · Scan to order", 26, 112);
    ["All", "Tiffin", "Drinks"].forEach((c, i) => {
      const x = 22 + i * 108;
      g.fillStyle = i === 0 ? C.accent : C.white;
      rr(g, x, 172, 96, 42, 21);
      g.fill();
      g.fillStyle = i === 0 ? C.white : C.ink;
      g.font = `500 18px ${font}`;
      g.fillText(c, x + 22, 199);
    });
    MENU.slice(0, 5).forEach((m, i) => {
      const y = 236 + i * 92;
      const on = i === highlight;
      g.fillStyle = C.white;
      rr(g, 18, y, W - 36, 80, 14);
      g.fill();
      g.strokeStyle = on ? C.accent : C.line;
      g.lineWidth = on ? 3 : 2;
      g.stroke();
      g.fillStyle = "#F0E6D2";
      rr(g, 30, y + 12, 56, 56, 10);
      g.fill();
      g.fillStyle = C.ink;
      g.font = `600 20px ${font}`;
      g.fillText(m.name, 100, y + 36);
      g.fillStyle = C.muted;
      g.font = `500 17px ${font}`;
      g.fillText(inr(m.price), 100, y + 62);
      g.fillStyle = on ? C.accent : C.wash;
      rr(g, W - 92, y + 22, 58, 36, 10);
      g.fill();
      g.fillStyle = on ? C.white : C.accentInk;
      g.font = `600 17px ${font}`;
      g.fillText(on ? "✓" : "Add", W - (on ? 69 : 80), y + 46);
    });
    g.fillStyle = C.accent;
    rr(g, 18, H - 78, W - 36, 58, 16);
    g.fill();
    g.fillStyle = C.white;
    g.font = `600 20px ${font}`;
    g.textAlign = "center";
    g.fillText(`View order · ${highlight + 1} item${highlight ? "s" : ""}`, W / 2, H - 42);
    g.textAlign = "left";
    menu.tex.needsUpdate = true;
  };

  // ---------- story state: tap items → pay → receipt prints ----------
  let step = 0;
  let order: number[] = [];
  let paperState: "hidden" | "printing" | "out" | "tearing" = "hidden";
  let paperT = 0;
  let barTargets = [0.35, 0.55, 0.45, 0.8];

  const advance = () => {
    if (step < SEQUENCE.length) {
      order = [...order, SEQUENCE[step]];
      drawPos(order, SEQUENCE[step], false);
      drawMenu(step % 5);
      step++;
    } else if (step === SEQUENCE.length) {
      const { total, counts } = drawPos(order, -1, true);
      drawReceipt(counts, total);
      paperState = "printing";
      paperT = 0;
      barTargets = barTargets.map(() => 0.3 + Math.random() * 0.6);
      barTargets[3] = 0.95;
      step++;
    } else {
      order = [];
      step = 0;
      drawPos(order, -1, false);
      if (paperState === "out") {
        paperState = "tearing";
        paperT = 0;
      }
    }
  };

  // initial frame shows a mid-order state so the static/reduced-motion view is meaningful
  order = [0, 1, 3];
  step = 3;
  drawPos(order, 3, false);
  drawMenu(2);
  {
    const { total, counts } = drawPos([0, 1, 3, 1], -1, true);
    drawReceipt(counts, total);
    drawPos(order, 3, false);
  }
  if (reducedMotion) setPaper(0.75);

  // ---------- sizing ----------
  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    // fit ~5.7 units wide and ~3.7 units tall regardless of container shape
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(5.7 / (2 * t * aspect), 3.7 / (2 * t));
    camera.position.set(0, 1.25, dist);
    camera.lookAt(0, 0.05, 0);
    camera.updateProjectionMatrix();
    if (!running) renderer.render(scene, camera);
  };

  // ---------- interaction + loop ----------
  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!coarse && !reducedMotion) window.addEventListener("pointermove", onPointer, { passive: true });

  const clock = new THREE.Clock();
  let raf = 0;
  let running = false;
  let visible = true;
  let elapsed = 0;
  let lastStep = 0;
  const rot = { x: 0, y: 0 };
  const lerp = THREE.MathUtils.lerp;
  const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    const t = elapsed;

    if (t - lastStep > 1.25) {
      lastStep = t;
      advance();
    }

    // intro: settle in from a turned, slightly smaller pose
    const intro = easeOut(t / 1.4);
    const rect = container.getBoundingClientRect();
    const scrolled = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)));

    const swayX = coarse ? Math.sin(t * 0.5) * 0.18 : pointer.x * 0.32;
    const swayY = coarse ? Math.sin(t * 0.37) * 0.05 : pointer.y * 0.12;
    rot.y = lerp(rot.y, swayX + scrolled * 0.7, 0.06);
    rot.x = lerp(rot.x, swayY + scrolled * 0.18, 0.06);
    rig.rotation.y = -0.18 + rot.y - (1 - intro) * 0.7;
    rig.rotation.x = rot.x;
    rig.scale.setScalar(0.86 + intro * 0.14);
    rig.position.y = scrolled * 0.6;

    terminal.position.y = Math.sin(t * 0.9) * 0.04;
    phone.position.y = -0.32 + Math.sin(t * 1.1 + 1) * 0.09;
    phone.rotation.z = 0.06 + Math.sin(t * 0.7) * 0.03;
    chart.position.y = 1.42 + Math.sin(t * 1.0 + 2) * 0.08;
    coinRig.position.y = 1.4 + Math.sin(t * 1.3 + 0.5) * 0.1;
    coinRig.rotation.y = Math.sin(t * 0.8) * 0.55;
    bars.forEach((b, i) => (b.scale.y = lerp(b.scale.y, barTargets[i] * (1 + Math.sin(t * 1.6 + i) * 0.04), 0.06)));

    // receipt paper
    if (paperState === "printing") {
      paperT += dt / 1.6;
      setPaper(paperT); // linear feed, like a real thermal printer
      paperMat.opacity = 1;
      if (paperT >= 1) paperState = "out";
    } else if (paperState === "tearing") {
      paperT += dt / 0.7;
      paper.position.y = 0.27 + easeOut(paperT) * 0.6;
      paperMat.opacity = 1 - easeOut(paperT);
      if (paperT >= 1) {
        paperState = "hidden";
        paper.position.y = 0.27;
        paperMat.opacity = 1;
        setPaper(0);
      }
    }

    renderer.render(scene, camera);
  };

  const start = () => {
    if (running || reducedMotion || !visible || document.hidden) return;
    running = true;
    clock.getDelta();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(container);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  resize();
  if (reducedMotion) {
    rig.rotation.y = -0.18;
    renderer.render(scene, camera);
  } else {
    start();
  }
  onReady?.();

  return () => {
    stop();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onPointer);
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
