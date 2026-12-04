// Home page hero: an old employee badge on a lanyard.
// It hangs from the top of the page, swings when you scroll, and can be grabbed and thrown.
import {
  WebGLRenderer, Scene, PerspectiveCamera, PMREMGenerator, Group, Mesh, Shape, ExtrudeGeometry,
  PlaneGeometry, BoxGeometry, TorusGeometry, BufferGeometry, BufferAttribute, MeshStandardMaterial,
  MeshPhysicalMaterial, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping, DirectionalLight,
  AmbientLight, Vector3, Matrix4, Quaternion, DoubleSide,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const hero = document.querySelector(".hero");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (hero) start().catch(() => { const c = hero.querySelector(".h3d"); if (c) c.remove(); });

async function start() {
  await Promise.all([document.fonts.load("100px Bebas"), document.fonts.load("600 26px Archivo")]);
  const canvas = document.createElement("canvas");
  canvas.className = "h3d";
  canvas.setAttribute("aria-hidden", "true");
  hero.appendChild(canvas);
  const grab = document.createElement("div");
  grab.className = "h3d-grab";
  grab.setAttribute("aria-hidden", "true");
  hero.appendChild(grab);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new Scene();
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.45;
  scene.add(new AmbientLight(0xffffff, 0.35));
  const key = new DirectionalLight(0xfff4d6, 1.7); key.position.set(-300, 400, 600); scene.add(key);
  const rim = new DirectionalLight(0xffdb15, 1.4); rim.position.set(400, -100, -300); scene.add(rim);
  const camera = new PerspectiveCamera(28, 1, 10, 6000);

  // ---- badge artwork, drawn on a canvas so it uses the site's own fonts
  const CW = 512, CH = 768;
  const mk = () => { const c = document.createElement("canvas"); c.width = CW; c.height = CH; return c; };
  const clip = (x) => { x.clearRect(0, 0, CW, CH); x.beginPath(); x.roundRect(0, 0, CW, CH, 44); x.clip(); };
  const fc = mk(), fx = fc.getContext("2d"), bc = mk(), bx = bc.getContext("2d");
  function front(label) {
    fx.save(); clip(fx);
    fx.fillStyle = "#f4f2eb"; fx.fillRect(0, 0, CW, CH);
    fx.fillStyle = "#ffdb15"; fx.fillRect(0, 0, CW, 190);
    fx.fillStyle = "#0b0805"; fx.beginPath(); fx.roundRect(196, 34, 120, 26, 13); fx.fill();
    fx.textAlign = "center"; fx.textBaseline = "alphabetic";
    fx.font = "62px Bebas"; fx.fillText("FORMER EMPLOYEE", CW / 2, 150);
    let size = 300; fx.font = size + "px Bebas";
    while (fx.measureText(label).width > 430) { size -= 6; fx.font = size + "px Bebas"; }
    fx.fillText(label, CW / 2, 330 + size * 0.36);
    fx.fillStyle = "#6b665b"; fx.font = "600 25px Archivo"; fx.fillText("ACCOUNT STATUS", CW / 2, 548);
    fx.fillStyle = "#0b0805"; fx.font = "92px Bebas"; fx.fillText("STILL YOURS", CW / 2, 632);
    let bxp = 56; const bars = [6, 2, 4, 2, 8, 3, 2, 6, 4, 2, 3, 8, 2, 4, 6, 2, 3, 2, 8, 4, 2, 6, 3, 2, 4, 8, 2, 3, 6, 2, 4, 2, 8, 3, 6, 2];
    bars.forEach((b, i) => { if (i % 2 === 0 && bxp < 456) fx.fillRect(bxp, 672, b, 56); bxp += b + 3; });
    fx.restore();
  }
  bx.save(); clip(bx);
  bx.fillStyle = "#11100e"; bx.fillRect(0, 0, CW, CH);
  bx.textAlign = "center"; bx.fillStyle = "#ffdb15"; bx.font = "170px Bebas"; bx.fillText("$66,691", CW / 2, 330);
  bx.fillStyle = "#f4f2eb"; bx.font = "500 30px Archivo";
  bx.fillText("average balance in a", CW / 2, 400); bx.fillText("forgotten 401(k)", CW / 2, 442);
  bx.fillStyle = "#aaa496"; bx.font = "400 22px Archivo"; bx.fillText("Industry estimate, July 2025", CW / 2, 500);
  bx.fillStyle = "#ffdb15"; bx.fillRect(0, 650, CW, 118);
  bx.fillStyle = "#0b0805"; bx.font = "64px Bebas"; bx.fillText("OLD ACCOUNT GUIDE", CW / 2, 732);
  bx.restore();
  const labels = ["401(K)", "TSP", "403(B)", "457(B)", "IRA", "PENSION"]; let li = 0;
  front(labels[0]);
  const ft = new CanvasTexture(fc), bt = new CanvasTexture(bc);
  ft.colorSpace = bt.colorSpace = SRGBColorSpace; ft.anisotropy = bt.anisotropy = 8;

  // ---- badge model. Built at 200 x 300 and scaled to fit the screen.
  const BW = 200, BH = 300, R = 17, D = 5;
  const sh = new Shape();
  sh.moveTo(-BW / 2 + R, -BH / 2); sh.lineTo(BW / 2 - R, -BH / 2); sh.absarc(BW / 2 - R, -BH / 2 + R, R, -Math.PI / 2, 0);
  sh.lineTo(BW / 2, BH / 2 - R); sh.absarc(BW / 2 - R, BH / 2 - R, R, 0, Math.PI / 2);
  sh.lineTo(-BW / 2 + R, BH / 2); sh.absarc(-BW / 2 + R, BH / 2 - R, R, Math.PI / 2, Math.PI);
  sh.lineTo(-BW / 2, -BH / 2 + R); sh.absarc(-BW / 2 + R, -BH / 2 + R, R, Math.PI, Math.PI * 1.5);
  const body = new Mesh(
    new ExtrudeGeometry(sh, { depth: D, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.2, bevelSegments: 3, curveSegments: 10 }).center(),
    new MeshPhysicalMaterial({ color: 0x1a1917, roughness: 0.35, metalness: 0.2, clearcoat: 0.6 }));
  const face = (tex) => new Mesh(new PlaneGeometry(BW - 2, BH - 2),
    new MeshPhysicalMaterial({ map: tex, transparent: true, alphaTest: 0.5, roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.25 }));
  const f = face(ft); f.position.z = D / 2 + 1.5;
  const b = face(bt); b.position.z = -D / 2 - 1.5; b.rotation.y = Math.PI;
  const metal = new MeshStandardMaterial({ color: 0xd9d6cc, roughness: 0.22, metalness: 1 });
  const clipBox = new Mesh(new BoxGeometry(34, 26, 9), metal); clipBox.position.y = BH / 2 + 8;
  const ring = new Mesh(new TorusGeometry(11, 2.4, 10, 28), metal); ring.position.y = BH / 2 + 28; ring.rotation.y = Math.PI / 2;
  const badge = new Group(); badge.add(body, f, b, clipBox, ring); scene.add(badge);

  // ---- lanyard: a flat ribbon rebuilt every frame from the rope points
  const N = 10;
  const ribbonGeo = new BufferGeometry();
  const rpos = new Float32Array((N + 1) * 2 * 3);
  ribbonGeo.setAttribute("position", new BufferAttribute(rpos, 3));
  const idx = []; for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  ribbonGeo.setIndex(idx);
  const ribbon = new Mesh(ribbonGeo, new MeshStandardMaterial({ color: 0xffdb15, roughness: 0.7, metalness: 0, side: DoubleSide }));
  ribbon.frustumCulled = false; scene.add(ribbon);

  // ---- physics: points joined by fixed-length links (verlet)
  let W = 0, H = 0, s = 1, L = 100, ribW = 14, ax = 0, ay = 0;
  const P = []; for (let i = 0; i <= N + 1; i++) P.push({ x: 0, y: 0, z: 0, px: 0, py: 0, pz: 0 });
  const tip = P[N + 1]; // bottom of the badge
  let yaw = 0, yawV = 0, dragging = false, tx = 0, ty = 0, kick = 0, t = 0;
  const seg = (i) => (i === N + 1 ? (BH + 40) * s : L / N);

  function layout() {
    W = hero.clientWidth; H = Math.min(hero.clientHeight, 900);
    canvas.style.height = H + "px";
    renderer.setSize(W, H, false);
    const dist = H / 2 / Math.tan((28 * Math.PI) / 360);
    camera.aspect = W / H; camera.position.set(0, 0, dist); camera.far = dist * 4; camera.updateProjectionMatrix();
    const small = W < 720, hr = hero.getBoundingClientRect();
    const sub = hero.querySelector(".sub").getBoundingClientRect(), wrap = hero.querySelector(".wrap").getBoundingClientRect();
    let cx;
    if (small) {
      // phone: the badge hangs beside the intro text, below the headline
      s = Math.max(0.5, Math.min(0.6, (W * 0.3) / BW)); ribW = 9;
      cx = W - (BW * s) / 2 - 20;
      L = Math.max(30, sub.top - hr.top + 30 - 40 * s);
    } else {
      // wide screens: hang it in the gap between the headline and the intro text when there is room
      const r = document.createRange(); r.selectNodeContents(hero.querySelector(".say"));
      const textRight = r.getBoundingClientRect().right, gap = sub.left - textRight;
      ribW = 15;
      if (gap > BW * 0.98 + 50) { s = 0.98; cx = textRight - hr.left + gap / 2; L = 120; }
      else { s = 0.72; cx = wrap.right - hr.left - 40 - (BW * s) / 2; L = 16; }
    }
    badge.scale.setScalar(s);
    ax = cx - W / 2; ay = H / 2 + 30;
    let y = ay;
    P.forEach((p, i) => { if (i) y -= seg(i); p.x = p.px = ax + (i ? 6 : 0); p.y = p.py = y; p.z = p.pz = 0; });
  }

  function step(dt) {
    t += dt;
    const g = 2400 * dt * dt, wind = Math.sin(t * 0.9) * 26 * dt * dt, windZ = Math.cos(t * 0.7) * 60 * dt * dt;
    for (let i = 1; i <= N + 1; i++) {
      const p = P[i], vx = (p.x - p.px) * 0.988, vy = (p.y - p.py) * 0.988, vz = (p.z - p.pz) * 0.988;
      p.px = p.x; p.py = p.y; p.pz = p.z;
      p.x += vx + wind; p.y += vy - g; p.z += vz + windZ;
    }
    if (kick) { tip.x += kick * 0.5; tip.z += kick; kick = 0; }
    for (let k = 0; k < 14; k++) {
      P[0].x = ax; P[0].y = ay; P[0].z = 0;
      if (dragging) { tip.x = tx; tip.y = ty; tip.z = 0; }
      for (let i = 1; i <= N + 1; i++) {
        const a = P[i - 1], c = P[i], dx = c.x - a.x, dy = c.y - a.y, dz = c.z - a.z;
        const d = Math.hypot(dx, dy, dz) || 1, diff = (d - seg(i)) / d;
        const wa = i === 1 ? 0 : 0.5, wc = dragging && i === N + 1 ? 0 : 1 - wa;
        a.x += dx * diff * wa; a.y += dy * diff * wa; a.z += dz * diff * wa;
        c.x -= dx * diff * wc; c.y -= dy * diff * wc; c.z -= dz * diff * wc;
      }
    }
    yawV += -(tip.x - tip.px) * 0.004 - yaw * 14 * dt; yawV *= 0.965; yaw += yawV * dt * 5;
  }

  const up = new Vector3(), right = new Vector3(), fwd = new Vector3(), m = new Matrix4(), q = new Quaternion(), qy = new Quaternion(), Y = new Vector3(0, 1, 0);
  const tan = new Vector3(), side = new Vector3(), toCam = new Vector3(0, 0, 1);
  function draw() {
    const top = P[N];
    up.set(top.x - tip.x, top.y - tip.y, top.z - tip.z).normalize();
    right.crossVectors(up, toCam); if (right.lengthSq() < 1e-4) right.set(1, 0, 0); right.normalize();
    fwd.crossVectors(right, up).normalize();
    m.makeBasis(right, up, fwd); q.setFromRotationMatrix(m); qy.setFromAxisAngle(Y, yaw);
    badge.quaternion.copy(q).multiply(qy);
    const off = (BH / 2 + 40) * s;
    badge.position.set(top.x - up.x * off, top.y - up.y * off, top.z - up.z * off);
    for (let i = 0; i <= N; i++) {
      const a = P[Math.max(i - 1, 0)], c = P[Math.min(i + 1, N)], p = P[i];
      tan.set(c.x - a.x, c.y - a.y, c.z - a.z).normalize();
      side.crossVectors(tan, toCam).normalize().multiplyScalar(ribW / 2);
      rpos.set([p.x - side.x, p.y - side.y, p.z - side.z, p.x + side.x, p.y + side.y, p.z + side.z], i * 6);
    }
    ribbonGeo.attributes.position.needsUpdate = true; ribbonGeo.computeVertexNormals();
    const gw = BW * s, gh = BH * s;
    grab.style.width = gw + "px"; grab.style.height = gh + "px";
    grab.style.transform = "translate(" + (badge.position.x + W / 2 - gw / 2) + "px," + (H / 2 - badge.position.y - gh / 2) + "px)";
    renderer.render(scene, camera);
  }

  layout();
  if (still) { for (let i = 0; i < 400; i++) step(1 / 60); yaw = 0; draw(); grab.remove(); return; }
  // start with a push so it swings in
  tip.px -= 5; tip.pz -= 7;

  let visible = true, last = 0, raf = 0, acc = 0;
  const loop = (now) => {
    raf = 0; if (!visible || document.hidden) return;
    const dt = Math.min((now - last) / 1000 || 0, 0.05); last = now; acc += dt;
    while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; }
    draw(); raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) wake(); }).observe(canvas);
  document.addEventListener("visibilitychange", wake);
  new ResizeObserver(() => { const w = hero.clientWidth; if (Math.abs(w - W) > 1) layout(); }).observe(hero);

  let sy = scrollY;
  addEventListener("scroll", () => { const d = scrollY - sy; sy = scrollY; kick = Math.max(-5, Math.min(5, kick + d * 0.08)); }, { passive: true });

  const point = (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left - W / 2, y = H / 2 - (e.clientY - r.top) - BH * s * 0.5;
    const dx = x - ax, dy = y - ay, reach = L + (BH + 40) * s - 4, d = Math.hypot(dx, dy) || 1, k = Math.min(1, reach / d);
    tx = ax + dx * k; ty = ay + dy * k;
  };
  grab.addEventListener("pointerdown", (e) => { dragging = true; grab.setPointerCapture(e.pointerId); grab.classList.add("on"); point(e); e.preventDefault(); });
  grab.addEventListener("pointermove", (e) => { if (dragging) point(e); });
  const drop = () => { dragging = false; grab.classList.remove("on"); };
  grab.addEventListener("pointerup", drop); grab.addEventListener("pointercancel", drop);

  // flip to the next account type every few seconds
  setInterval(() => {
    if (dragging || !visible || document.hidden) return;
    yaw -= Math.PI * 2; yawV = 0;
    setTimeout(() => { li = (li + 1) % labels.length; front(labels[li]); ft.needsUpdate = true; }, 380);
  }, 3600);
  wake();
}
