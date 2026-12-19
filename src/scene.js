import * as T from "three";
export function mount(host) {
  const fallback = host.querySelector("img"),
    canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true });
  const small = matchMedia("(max-width:759px)").matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 1.6));
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(40, 1, 0.1, 30);
  camera.position.z = 7;
  const globe = new T.Group();
  scene.add(globe);
  const mint = 0x68efbf;
  // A geodesic mesh provides shared vertices for the identity nodes.
  const mesh = new T.IcosahedronGeometry(1.77, small ? 3 : 6);
  globe.add(
    new T.LineSegments(
      new T.WireframeGeometry(mesh),
      new T.LineBasicMaterial({
        color: mint,
        transparent: true,
        opacity: 0.21,
      }),
    ),
  );
  globe.add(
    new T.Points(mesh, new T.PointsMaterial({ size: 0.032, color: mint })),
  );
  const positions = [];
  for (let i = 0; i < (small ? 900 : 3400); i++) {
    const r = 1.79 + Math.random() ** 6 * 0.47;
    const p = new T.Vector3().randomDirection().multiplyScalar(r);
    positions.push(...p.toArray());
  }
  const dust = new T.BufferGeometry();
  dust.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  globe.add(
    new T.Points(
      dust,
      new T.PointsMaterial({
        size: 0.012,
        color: mint,
        transparent: true,
        opacity: 0.65,
      }),
    ),
  );
  const bead = new T.SphereGeometry(0.045, 12, 8),
    material = new T.MeshBasicMaterial({ color: 0xcaffed });
  for (let i = 0; i < 3; i++) {
    const ring = new T.Mesh(
      new T.TorusGeometry(2.23 - i * 0.09, 0.003, 5, 140),
      new T.MeshBasicMaterial({ color: mint, transparent: true, opacity: 0.6 }),
    );
    ring.rotation.set(1.22, i * 0.54 - 0.55, i);
    const node = new T.Mesh(bead, material);
    node.position.x = 2.23 - i * 0.09;
    ring.add(node);
    scene.add(ring);
  }
  let x = 0,
    y = 0,
    last = 0;
  if (!small)
    addEventListener("pointermove", (e) => {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
    });
  function frame(t) {
    if (t - last < (small ? 40 : 25)) return;
    last = t;
    camera.position.z = 7 + (scrollY / innerHeight) * 1.7;
    globe.rotation.y += (t * 0.000095 + x * 0.52 - globe.rotation.y) * 0.055;
    globe.rotation.x += (y * 0.65 - globe.rotation.x) * 0.055;
    scene.rotation.z = Math.sin(t * 0.00025) * 0.22 - 0.44;
    renderer.render(scene, camera);
    fallback.hidden = true;
  }
  host.insertBefore(canvas, host.lastElementChild);
  const resize = () =>
    renderer.setSize(host.clientWidth, host.clientWidth, false);
  resize();
  new ResizeObserver(resize).observe(host);
  const watch = new IntersectionObserver(([entry]) =>
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null),
  );
  watch.observe(host);
  canvas.addEventListener("webglcontextlost", () => {
    watch.disconnect();
    renderer.setAnimationLoop(null);
    fallback.hidden = false;
    canvas.hidden = true;
  });
}
