document.addEventListener('DOMContentLoaded', () => {
  const UNLOCK_KEY = 'bday_21_unlocked';

  // Protect route
  if (sessionStorage.getItem(UNLOCK_KEY) !== 'true') {
    window.location.replace('../index.html');
    return;
  }

  const MAX_STEMS = 12;

  const FLOWER_META = {
    'red-rose': { name: 'Red Rose', meaning: 'Deep Love' },
    'pink-rose': { name: 'Pink Rose', meaning: 'Sweetness' },
    'hydrangea': { name: 'Hydrangea', meaning: 'Heartfelt Devotion' },
    'peony': { name: 'Blush Peony', meaning: 'Romance' },
    'tulip': { name: 'Crimson Tulip', meaning: 'Forever Yours' },
    'babys-breath': { name: "Baby's Breath", meaning: 'Pure Heart' }
  };

  // Dome coordinates so blooms & stems sit cleanly inside the open wrap
  const DOME_SLOTS = [
    { x: 0.0,   y: 1.34, z: 0.0,   rx: 0.0,   rz: 0.0,   scale: 1.06 },
    { x: -0.34, y: 1.24, z: 0.26,  rx: 0.18,  rz: 0.20,  scale: 0.98 },
    { x: 0.34,  y: 1.24, z: 0.26,  rx: 0.18,  rz: -0.20, scale: 0.98 },
    { x: 0.0,   y: 1.22, z: -0.38, rx: -0.22, rz: 0.0,   scale: 0.98 },
    { x: -0.38, y: 1.20, z: -0.24, rx: -0.14, rz: 0.24,  scale: 0.96 },
    { x: 0.38,  y: 1.20, z: -0.24, rx: -0.14, rz: -0.24, scale: 0.96 },
    { x: 0.0,   y: 1.12, z: 0.46,  rx: 0.26,  rz: 0.0,   scale: 1.00 },
    { x: -0.52, y: 1.06, z: 0.08,  rx: 0.06,  rz: 0.28,  scale: 0.92 },
    { x: 0.52,  y: 1.06, z: 0.08,  rx: 0.06,  rz: -0.28, scale: 0.92 },
    { x: -0.30, y: 1.02, z: 0.46,  rx: 0.26,  rz: 0.18,  scale: 0.90 },
    { x: 0.30,  y: 1.02, z: 0.46,  rx: 0.26,  rz: -0.18, scale: 0.90 },
    { x: 0.0,   y: 1.00, z: -0.50, rx: -0.28, rz: 0.0,   scale: 0.90 }
  ];

  let selectedStems = [];
  let wrapHexColor = '#991b1b';
  let isShowcaseMode = false;
  let isAutoSpinning = true;

  // DOM Elements
  const webglStage = document.getElementById('webglStage');
  const canvas = document.getElementById('bouquetCanvas');
  const emptyPrompt = document.getElementById('emptyPrompt');
  const stemCounter = document.getElementById('stemCounter');
  const spinToggleBtn = document.getElementById('spinToggleBtn');
  const spinToggleLabel = document.getElementById('spinToggleLabel');
  const orbitHint = document.getElementById('orbitHint');
  const stageBadgeText = document.getElementById('stageBadgeText');
  const studioTitle = document.getElementById('studioTitle');
  const studioSub = document.getElementById('studioSub');
  const builderPanel = document.getElementById('builderPanel');
  const showcasePanel = document.getElementById('showcasePanel');
  const flowerChips = document.querySelectorAll('.flower-chip');
  const wrapDots = document.querySelectorAll('.wrap-dot');
  const wrapColorPicker = document.getElementById('wrapColorPicker');
  const showcaseColorPicker = document.getElementById('showcaseColorPicker');
  const customColorBadge = document.getElementById('customColorBadge');
  const undoStemBtn = document.getElementById('undoStemBtn');
  const clearBouquetBtn = document.getElementById('clearBouquetBtn');
  const builderFeedback = document.getElementById('builderFeedback');
  const finishBouquetBtn = document.getElementById('finishBouquetBtn');
  const meaningPills = document.getElementById('meaningPills');
  const savePngBtn = document.getElementById('savePngBtn');
  const editAgainBtn = document.getElementById('editAgainBtn');
  const backBtn = document.getElementById('backBtn');

  // =========================================================
  // THREE.JS SCENE SETUP
  // =========================================================
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    webglStage.clientWidth / webglStage.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0.85, 5.4);
  camera.lookAt(0, 0.25, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(webglStage.clientWidth, webglStage.clientHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;

  // Studio Three-Point Lighting
  scene.add(new THREE.AmbientLight(0xfff5f7, 0.9));

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(3.5, 6, 4.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xffccd5, 0.65);
  fillLight.position.set(-4, 2, 3);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe4e6, 0.75);
  rimLight.position.set(0, 4, -5);
  scene.add(rimLight);

  // Root Group that Rotates & Floats
  const bouquetRoot = new THREE.Group();
  bouquetRoot.position.y = -0.2;
  scene.add(bouquetRoot);

  const wrapGroup = new THREE.Group();
  const stemsGroup = new THREE.Group();
  bouquetRoot.add(wrapGroup);
  bouquetRoot.add(stemsGroup);

  // Shared Wrap Materials for Instant Lag-Free Color Updates
  const outerConeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(wrapHexColor),
    roughness: 0.62,
    side: THREE.FrontSide
  });

  const innerConeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(wrapHexColor).lerp(new THREE.Color(0xffffff), 0.72),
    roughness: 0.7,
    side: THREE.BackSide
  });

  const ribbonMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(wrapHexColor).lerp(new THREE.Color(0xffffff), 0.55),
    roughness: 0.28,
    metalness: 0.15
  });

  function applyWrapColor(hex) {
    wrapHexColor = hex;
    const base = new THREE.Color(hex);
    outerConeMat.color.copy(base);
    innerConeMat.color.copy(base).lerp(new THREE.Color(0xffffff), 0.72);
    ribbonMat.color.copy(base).lerp(new THREE.Color(0xffffff), 0.55);

    wrapColorPicker.value = hex;
    showcaseColorPicker.value = hex;
    customColorBadge.style.background = hex;

    wrapDots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.color.toLowerCase() === hex.toLowerCase());
    });
  }

  // Ambient Floating Rose Petals
  const floatingPetals = [];
  const petalGeo = new THREE.CircleGeometry(0.055, 6);
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    side: THREE.DoubleSide,
    roughness: 0.5,
    transparent: true,
    opacity: 0.65
  });

  for (let i = 0; i < 18; i++) {
    const p = new THREE.Mesh(petalGeo, petalMat);
    p.position.set(
      (Math.random() - 0.5) * 4.5,
      (Math.random() - 0.5) * 3.5,
      (Math.random() - 0.5) * 3.0 - 0.5
    );
    p.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    p.userData = {
      speedY: 0.003 + Math.random() * 0.004,
      rotSpeed: 0.01 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2
    };
    scene.add(p);
    floatingPetals.push(p);
  }

  // =========================================================
  // 3D PROCEDURAL FLOWER & WRAP BUILDERS
  // =========================================================
  function createCurvedPetalGeometry(width, height, cupDepth) {
    const geo = new THREE.PlaneGeometry(width, height, 6, 8);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const normX = x / (width * 0.5);
      const normY = (y + height * 0.5) / height;

      const widthFactor = Math.sin(normY * Math.PI * 0.85 + 0.15);
      pos.setX(i, x * widthFactor);

      const cup = (1 - normX * normX) * cupDepth * Math.sin(normY * Math.PI);
      const tipCurl = Math.pow(normY, 2.4) * (cupDepth * 0.65);
      pos.setZ(i, cup - tipCurl);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function build3DRose(mainHex, innerHex) {
    const group = new THREE.Group();
    const outerMat = new THREE.MeshStandardMaterial({
      color: mainHex,
      roughness: 0.42,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    const innerMat = new THREE.MeshStandardMaterial({
      color: innerHex,
      roughness: 0.35,
      metalness: 0.05,
      side: THREE.DoubleSide
    });

    const bud = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.22, 12), innerMat);
    bud.position.y = 0.10;
    group.add(bud);

    const rings = [
      { count: 5, radius: 0.085, tilt: 0.28, w: 0.20, h: 0.23, mat: innerMat },
      { count: 6, radius: 0.14,  tilt: 0.55, w: 0.26, h: 0.26, mat: outerMat },
      { count: 7, radius: 0.19,  tilt: 0.82, w: 0.31, h: 0.28, mat: outerMat }
    ];

    rings.forEach((ring, rIdx) => {
      const pGeo = createCurvedPetalGeometry(ring.w, ring.h, 0.085);
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 + rIdx * 0.5;
        const petal = new THREE.Mesh(pGeo, ring.mat);
        petal.position.set(
          Math.sin(angle) * ring.radius,
          0.11,
          Math.cos(angle) * ring.radius
        );
        petal.rotation.y = angle;
        petal.rotation.x = ring.tilt;
        group.add(petal);
      }
    });

    return group;
  }

  function build3DHydrangea() {
    const group = new THREE.Group();
    const palette = [0x60a5fa, 0x818cf8, 0x93c5fd, 0xa5b4fc];
    const centerMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.3 });
    const floretPetalGeo = createCurvedPetalGeometry(0.10, 0.11, 0.03);

    const floretCount = 26;
    for (let i = 0; i < floretCount; i++) {
      const phi = Math.acos(1 - ((i + 0.5) / floretCount) * 0.85);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 0.30;

      const floret = new THREE.Group();
      floret.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) - 0.02,
        r * Math.sin(phi) * Math.sin(theta)
      );
      floret.lookAt(0, -0.2, 0);
      floret.rotateX(Math.PI);

      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        roughness: 0.45,
        side: THREE.DoubleSide
      });

      for (let p = 0; p < 4; p++) {
        const pet = new THREE.Mesh(floretPetalGeo, mat);
        pet.rotation.y = (p * Math.PI) / 2;
        pet.rotation.x = 1.15;
        pet.position.set(Math.sin((p * Math.PI) / 2) * 0.036, 0, Math.cos((p * Math.PI) / 2) * 0.036);
        floret.add(pet);
      }

      floret.add(new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), centerMat));
      group.add(floret);
    }

    return group;
  }

  function build3DPeony() {
    const group = new THREE.Group();
    const outerMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45, side: THREE.DoubleSide });
    const innerMat = new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.4, side: THREE.DoubleSide });
    const stamenMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3 });

    const center = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), stamenMat);
    center.position.y = 0.075;
    group.add(center);

    const layers = [
      { count: 8,  radius: 0.10, tilt: 0.45, w: 0.22, h: 0.22, mat: innerMat },
      { count: 10, radius: 0.16, tilt: 0.82, w: 0.28, h: 0.25, mat: outerMat }
    ];

    layers.forEach((l, idx) => {
      const geo = createCurvedPetalGeometry(l.w, l.h, 0.10);
      for (let i = 0; i < l.count; i++) {
        const angle = (i / l.count) * Math.PI * 2 + idx * 0.3;
        const pet = new THREE.Mesh(geo, l.mat);
        pet.position.set(Math.sin(angle) * l.radius, 0.09, Math.cos(angle) * l.radius);
        pet.rotation.y = angle;
        pet.rotation.x = l.tilt;
        group.add(pet);
      }
    });

    return group;
  }

  function build3DTulip() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.32,
      metalness: 0.06,
      side: THREE.DoubleSide
    });
    const geo = createCurvedPetalGeometry(0.22, 0.34, 0.11);

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + (i % 2) * 0.12;
      const radius = i % 2 === 0 ? 0.10 : 0.12;
      const pet = new THREE.Mesh(geo, mat);
      pet.position.set(Math.sin(angle) * radius, 0.15, Math.cos(angle) * radius);
      pet.rotation.y = angle;
      pet.rotation.x = 0.16;
      group.add(pet);
    }

    return group;
  }

  function build3DBabysBreath() {
    const group = new THREE.Group();
    const sprigMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.7 });
    const pearlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });

    const offsets = [
      [0, 0.20, 0], [-0.13, 0.15, 0.10], [0.13, 0.16, -0.09],
      [-0.10, 0.10, -0.12], [0.12, 0.12, 0.12], [0, 0.13, 0.15], [0, 0.13, -0.15]
    ];

    offsets.forEach(([ox, oy, oz]) => {
      const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.18, 5), sprigMat);
      twig.position.set(ox * 0.5, oy * 0.5, oz * 0.5);
      twig.lookAt(ox, oy, oz);
      twig.rotateX(Math.PI / 2);
      group.add(twig);

      const blossom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.048, 1), pearlMat);
      blossom.position.set(ox, oy, oz);
      group.add(blossom);
    });

    return group;
  }

  function create3DFlowerUnit(type) {
    const unit = new THREE.Group();

    const stemMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.6 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.92, 8), stemMat);
    stem.position.y = -0.45;
    unit.add(stem);

    const leafGeo = createCurvedPetalGeometry(0.14, 0.24, 0.04);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.5, side: THREE.DoubleSide });

    const leaf1 = new THREE.Mesh(leafGeo, leafMat);
    leaf1.position.set(0.09, -0.20, 0.02);
    leaf1.rotation.z = -0.68;
    unit.add(leaf1);

    const leaf2 = new THREE.Mesh(leafGeo, leafMat);
    leaf2.position.set(-0.09, -0.30, 0.02);
    leaf2.rotation.z = 0.68;
    leaf2.rotation.y = 0.5;
    unit.add(leaf2);

    let head;
    switch (type) {
      case 'red-rose':
        head = build3DRose(0xb91c1c, 0x7f1d1d);
        break;
      case 'pink-rose':
        head = build3DRose(0xf43f5e, 0xfda4af);
        break;
      case 'hydrangea':
        head = build3DHydrangea();
        break;
      case 'peony':
        head = build3DPeony();
        break;
      case 'tulip':
        head = build3DTulip();
        break;
      case 'babys-breath':
        head = build3DBabysBreath();
        break;
      default:
        head = build3DRose(0xb91c1c, 0x7f1d1d);
    }

    unit.add(head);
    return unit;
  }

  function rebuild3DWrap() {
    while (wrapGroup.children.length) {
      wrapGroup.remove(wrapGroup.children[0]);
    }

    if (selectedStems.length === 0) return;

    const outerCone = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 0.22, 1.85, 28, 1, true),
      outerConeMat
    );
    outerCone.position.y = 0.15;
    wrapGroup.add(outerCone);

    const innerCone = new THREE.Mesh(
      new THREE.CylinderGeometry(1.10, 0.21, 1.84, 28, 1, true),
      innerConeMat
    );
    innerCone.position.y = 0.15;
    wrapGroup.add(innerCone);

    const bottomCap = new THREE.Mesh(
      new THREE.CircleGeometry(0.22, 28),
      outerConeMat
    );
    bottomCap.rotation.x = Math.PI / 2;
    bottomCap.position.y = -0.775;
    wrapGroup.add(bottomCap);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 10, 28), ribbonMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = -0.32;
    wrapGroup.add(band);

    const bowGroup = new THREE.Group();
    bowGroup.position.set(0, -0.32, 0.48);

    const loopGeo = new THREE.TorusGeometry(0.14, 0.038, 8, 18);
    const leftLoop = new THREE.Mesh(loopGeo, ribbonMat);
    leftLoop.position.set(-0.13, 0.02, 0);
    leftLoop.rotation.set(0.2, 0.3, 0.35);

    const rightLoop = new THREE.Mesh(loopGeo, ribbonMat);
    rightLoop.position.set(0.13, 0.02, 0);
    rightLoop.rotation.set(0.2, -0.3, -0.35);

    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), ribbonMat);
    bowGroup.add(leftLoop, rightLoop, knot);
    wrapGroup.add(bowGroup);
  }

  function rebuild3DBouquet(animateNewest = false) {
    while (stemsGroup.children.length) {
      stemsGroup.remove(stemsGroup.children[0]);
    }

    rebuild3DWrap();

    selectedStems.forEach((type, idx) => {
      const slot = DOME_SLOTS[idx];
      const flowerUnit = create3DFlowerUnit(type);
      flowerUnit.position.set(slot.x, slot.y, slot.z);
      flowerUnit.rotation.set(slot.rx, idx * 0.7, slot.rz);

      const targetScale = slot.scale;
      if (animateNewest && idx === selectedStems.length - 1) {
        flowerUnit.scale.set(0.01, 0.01, 0.01);
        flowerUnit.userData.popProgress = 0;
        flowerUnit.userData.targetScale = targetScale;
      } else {
        flowerUnit.scale.set(targetScale, targetScale, targetScale);
      }

      stemsGroup.add(flowerUnit);
    });
  }

  // =========================================================
  // 360° ROTATION TOGGLE, CLICK-TO-TOGGLE & DRAG-TO-ROTATE
  // =========================================================
  let rotY = 0;
  let rotX = 0.16;
  let isDragging = false;
  let movedDuringDrag = false;
  let downX = 0;
  let lastX = 0;
  let lastY = 0;

  function setSpinState(spinning) {
    isAutoSpinning = spinning;
    spinToggleBtn.classList.toggle('is-spinning', isAutoSpinning);
    spinToggleBtn.setAttribute('aria-pressed', String(isAutoSpinning));
    spinToggleLabel.textContent = isAutoSpinning ? '360° Spin: On' : '360° Spin: Paused';
  }

  spinToggleBtn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
  });

  spinToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setSpinState(!isAutoSpinning);
  });

  webglStage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    movedDuringDrag = false;
    downX = e.clientX;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.abs(e.clientX - downX) > 5) {
      movedDuringDrag = true;
    }
    lastX = e.clientX;
    lastY = e.clientY;

    rotY += dx * 0.012;
    rotX = Math.max(-0.25, Math.min(0.65, rotX + dy * 0.008));
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;

    // Clicking directly on the 3D stage (without dragging) toggles 360° rotation
    if (!movedDuringDrag && webglStage.contains(e.target) && !spinToggleBtn.contains(e.target)) {
      setSpinState(!isAutoSpinning);
    }
  });

  function animateScene() {
    requestAnimationFrame(animateScene);

    stemsGroup.children.forEach((child) => {
      if (child.userData.popProgress !== undefined && child.userData.popProgress < 1) {
        child.userData.popProgress = Math.min(1, child.userData.popProgress + 0.08);
        const t = child.userData.popProgress;
        const spring = 1 + Math.sin(t * Math.PI) * 0.16 * (1 - t);
        const s = child.userData.targetScale * t * spring;
        child.scale.set(s, s, s);
      }
    });

    if (!isDragging && isAutoSpinning) {
      rotY += isShowcaseMode ? 0.014 : 0.006;
    }

    bouquetRoot.rotation.y = rotY;
    bouquetRoot.rotation.x = rotX;
    bouquetRoot.position.y = -0.2 + Math.sin(Date.now() * 0.002) * 0.035;

    floatingPetals.forEach((p) => {
      p.position.y -= p.userData.speedY;
      p.position.x += Math.sin(Date.now() * 0.001 + p.userData.phase) * 0.0015;
      p.rotation.x += p.userData.rotSpeed;
      p.rotation.y += p.userData.rotSpeed;
      if (p.position.y < -1.8) {
        p.position.y = 1.9;
      }
    });

    renderer.render(scene, camera);
  }
  animateScene();

  window.addEventListener('resize', () => {
    if (!webglStage.clientWidth || !webglStage.clientHeight) return;
    camera.aspect = webglStage.clientWidth / webglStage.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(webglStage.clientWidth, webglStage.clientHeight);
  });

  // =========================================================
  // BUILDER UI, REAL-TIME COLOR PICKER & SHOWCASE TRANSITIONS
  // =========================================================
  function updateControlsUI() {
    stemCounter.textContent = `${selectedStems.length} / ${MAX_STEMS} Stems`;
    emptyPrompt.classList.toggle('hidden-prompt', selectedStems.length > 0);
    undoStemBtn.disabled = selectedStems.length === 0;
    clearBouquetBtn.disabled = selectedStems.length === 0;
  }

  flowerChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      builderFeedback.textContent = '';
      if (selectedStems.length >= MAX_STEMS) {
        builderFeedback.textContent = 'Your 3D bouquet is full (12 stems max)!';
        return;
      }
      selectedStems.push(chip.dataset.flower);
      updateControlsUI();
      rebuild3DBouquet(true);
    });
  });

  wrapDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      applyWrapColor(dot.dataset.color);
      if (selectedStems.length > 0 && wrapGroup.children.length === 0) {
        rebuild3DWrap();
      }
    });
  });

  // Instant, lag-free real-time color picker updates on 'input'
  wrapColorPicker.addEventListener('input', (e) => {
    applyWrapColor(e.target.value);
  });

  showcaseColorPicker.addEventListener('input', (e) => {
    applyWrapColor(e.target.value);
  });

  undoStemBtn.addEventListener('click', () => {
    builderFeedback.textContent = '';
    selectedStems.pop();
    updateControlsUI();
    rebuild3DBouquet(false);
  });

  clearBouquetBtn.addEventListener('click', () => {
    builderFeedback.textContent = '';
    selectedStems = [];
    updateControlsUI();
    rebuild3DBouquet(false);
  });

  finishBouquetBtn.addEventListener('click', () => {
    if (selectedStems.length === 0) {
      builderFeedback.textContent = 'Pick at least 1 flower stem first!';
      return;
    }

    isShowcaseMode = true;
    webglStage.classList.add('is-showcase');
    builderPanel.classList.add('hidden');
    showcasePanel.classList.remove('hidden');

    stageBadgeText.textContent = 'Your 21st Birthday Flowers';
    studioTitle.textContent = 'For My Favorite Person';
    studioSub.textContent = 'Tap 3D to pause/spin, drag to inspect, or save PNG';
    orbitHint.textContent = 'Drag • Tap 3D to toggle';

    const uniqueTypes = [...new Set(selectedStems)];
    meaningPills.innerHTML = uniqueTypes
      .map((t) => `<span class="meaning-tag">${FLOWER_META[t].name} • ${FLOWER_META[t].meaning}</span>`)
      .join('');

    setTimeout(() => {
      camera.aspect = webglStage.clientWidth / webglStage.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(webglStage.clientWidth, webglStage.clientHeight);
    }, 460);
  });

  editAgainBtn.addEventListener('click', () => {
    isShowcaseMode = false;
    webglStage.classList.remove('is-showcase');
    showcasePanel.classList.add('hidden');
    builderPanel.classList.remove('hidden');

    stageBadgeText.textContent = '3D Birthday Florist';
    studioTitle.textContent = 'Build Your Bouquet';
    studioSub.textContent = 'Tap flowers below to sculpt your 3D bouquet';
    orbitHint.textContent = 'Drag • Tap 3D to toggle';

    setTimeout(() => {
      camera.aspect = webglStage.clientWidth / webglStage.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(webglStage.clientWidth, webglStage.clientHeight);
    }, 460);
  });

  // =========================================================
  // EXPORT 3D RENDER TO HIGH-RES PNG KEEPSAKE CARD
  // =========================================================
  savePngBtn.addEventListener('click', () => {
    renderer.render(scene, camera);
    const webglDataUrl = canvas.toDataURL('image/png');

    const img = new Image();
    img.onload = () => {
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = 960;
      exportCanvas.height = 1200;
      const ctx = exportCanvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 0, exportCanvas.height);
      grad.addColorStop(0, '#fff1f2');
      grad.addColorStop(1, '#ffe4e6');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

      ctx.strokeStyle = '#fecdd3';
      ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, exportCanvas.width - 72, exportCanvas.height - 72);

      ctx.fillStyle = '#b91c1c';
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CHAPTER XXI • NOVEMBER 30', exportCanvas.width / 2, 115);

      ctx.fillStyle = '#2a0a10';
      ctx.font = 'bold 64px Georgia, serif';
      ctx.fillText('Happy 21st Birthday', exportCanvas.width / 2, 185);

      const targetW = 760;
      const targetH = (img.height / img.width) * targetW;
      const drawX = (exportCanvas.width - targetW) / 2;
      const drawY = 235 + Math.max(0, (660 - targetH) / 2);
      ctx.drawImage(img, drawX, drawY, targetW, targetH);

      ctx.fillStyle = '#7f4f56';
      ctx.font = 'italic 30px Georgia, serif';
      ctx.fillText('Handpicked in 3D with all my love ♥', exportCanvas.width / 2, 1065);

      const link = document.createElement('a');
      link.download = '21st-birthday-3d-bouquet.png';
      link.href = exportCanvas.toDataURL('image/png');
      link.click();
    };
    img.src = webglDataUrl;
  });

  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.add('page-exiting');
    setTimeout(() => {
      window.location.href = backBtn.getAttribute('href');
    }, 300);
  });

  applyWrapColor(wrapHexColor);
  updateControlsUI();
});