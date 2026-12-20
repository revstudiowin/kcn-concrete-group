import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type PourPhase = 'POURING' | 'FILLING' | 'FINISHED';

export function MiniatureConcretePour() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<PourPhase>('POURING');

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 235;
    const height = container.clientHeight || 600;
    const aspect = width / height;

    const getCameraFov = (currentAspect: number) => {
      const targetHFov = (width < 165 ? 36 : 30) * (Math.PI / 180);
      const vFov =
        (2 * Math.atan(Math.tan(targetHFov / 2) / Math.max(currentAspect, 0.12)) * 180) /
        Math.PI;
      return Math.min(Math.max(vFov, 32), 105);
    };

    const camera = new THREE.PerspectiveCamera(
      getCameraFov(aspect),
      aspect,
      0.1,
      60
    );
    camera.position.set(5.4, 2.0, 5.8);
    camera.lookAt(0.15, 0.45, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Studio metal/concrete reflections (eliminates flat plastic look)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.75;

    // Directional key + rim lighting
    const keyLight = new THREE.DirectionalLight(0xfffcf5, 2.1);
    keyLight.position.set(5.5, 9, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    const d = 3.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6fb8ff, 0.65);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    // Procedural subtle concrete noise texture for wet concrete realism
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const nCtx = noiseCanvas.getContext('2d');
    if (nCtx) {
      const imgData = nCtx.createImageData(128, 128);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const v = 115 + Math.floor(Math.random() * 38);
        imgData.data[i] = v;
        imgData.data[i + 1] = v + 2;
        imgData.data[i + 2] = v + 4;
        imgData.data[i + 3] = 255;
      }
      nCtx.putImageData(imgData, 0, 0);
    }
    const concreteTex = new THREE.CanvasTexture(noiseCanvas);
    concreteTex.wrapS = THREE.RepeatWrapping;
    concreteTex.wrapT = THREE.RepeatWrapping;
    concreteTex.repeat.set(2, 2);

    // Realistic industrial PBR materials
    const paintedBlueSteelMat = new THREE.MeshStandardMaterial({
      color: 0x1d70b6,
      roughness: 0.28,
      metalness: 0.58,
    });
    const gunmetalSteelMat = new THREE.MeshStandardMaterial({
      color: 0x1c1f22,
      roughness: 0.38,
      metalness: 0.82,
    });
    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x2b3035,
      roughness: 0.62,
      metalness: 0.72,
    });
    const chromeRodMat = new THREE.MeshStandardMaterial({
      color: 0xe6eaee,
      roughness: 0.08,
      metalness: 0.98,
    });
    const rubberHoseMat = new THREE.MeshStandardMaterial({
      color: 0x151719,
      roughness: 0.88,
      metalness: 0.05,
    });
    const formworkTimberMat = new THREE.MeshStandardMaterial({
      color: 0x2e3236,
      roughness: 0.82,
      metalness: 0.12,
    });
    const wetConcreteMat = new THREE.MeshStandardMaterial({
      map: concreteTex,
      color: 0x8b9196,
      roughness: 0.16,
      metalness: 0.06,
    });
    const streamConcreteMat = new THREE.MeshStandardMaterial({
      map: concreteTex,
      color: 0x949a9f,
      roughness: 0.14,
      metalness: 0.05,
    });

    // Soft contact shadow plane at slab level
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.22 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // --- 1. DETAILED INDUSTRIAL CONCRETE PLACING BOOM (Upper Right) ---
    const boomBase = new THREE.Group();
    boomBase.position.set(1.05, 1.55, -0.32);
    scene.add(boomBase);

    // Heavy central chassis + 4 angled outrigger legs with stabilizer pads
    const chassis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.14, 16),
      castIronMat
    );
    chassis.position.y = 0.07;
    chassis.castShadow = true;
    boomBase.add(chassis);

    const outriggerAngles = [
      Math.PI * 0.25,
      Math.PI * 0.75,
      Math.PI * 1.25,
      Math.PI * 1.75,
    ];
    outriggerAngles.forEach((angle) => {
      const legGroup = new THREE.Group();
      legGroup.rotation.y = angle;

      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.07, 0.48),
        gunmetalSteelMat
      );
      arm.position.set(0, 0.04, 0.32);
      arm.rotation.x = 0.22;
      arm.castShadow = true;
      legGroup.add(arm);

      const footPad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.1, 0.03, 12),
        castIronMat
      );
      footPad.position.set(0, -0.02, 0.54);
      footPad.castShadow = true;
      legGroup.add(footPad);

      boomBase.add(legGroup);
    });

    // Ribbed steel pedestal mast with bolted collar flanges
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.17, 0.78, 16),
      paintedBlueSteelMat
    );
    mast.position.y = 0.52;
    mast.castShadow = true;
    boomBase.add(mast);

    const mastFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.21, 0.05, 16),
      gunmetalSteelMat
    );
    mastFlange.position.y = 0.91;
    boomBase.add(mastFlange);

    // Turret swivel assembly
    const turret = new THREE.Group();
    turret.position.y = 1.02;
    boomBase.add(turret);

    const turretHousing = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.24, 0.42),
      gunmetalSteelMat
    );
    turretHousing.castShadow = true;
    turret.add(turretHousing);

    const counterweight = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.2, 0.22),
      paintedBlueSteelMat
    );
    counterweight.position.set(0, 0.02, -0.3);
    counterweight.castShadow = true;
    turret.add(counterweight);

    // Articulated Primary Boom Arm + Hydraulic Cylinder
    const arm1Pivot = new THREE.Group();
    arm1Pivot.position.set(0, 0.08, 0.12);
    turret.add(arm1Pivot);

    // Tapered welded steel arm1
    const arm1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 1.32, 0.15),
      paintedBlueSteelMat
    );
    arm1.position.y = 0.66;
    arm1.castShadow = true;
    arm1Pivot.add(arm1);

    // Knuckle pin boss
    const knuckle1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.18, 12),
      gunmetalSteelMat
    );
    knuckle1.rotation.z = Math.PI / 2;
    arm1Pivot.add(knuckle1);

    // Hydraulic cylinder barrel + bright chrome rod
    const hydBarrel1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.48, 12),
      gunmetalSteelMat
    );
    hydBarrel1.position.set(0, 0.28, 0.12);
    arm1Pivot.add(hydBarrel1);

    const hydRod1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.42, 12),
      chromeRodMat
    );
    hydRod1.position.set(0, 0.62, 0.12);
    arm1Pivot.add(hydRod1);

    // Articulated Secondary Jib Arm + Steel Delivery Pipeline
    const arm2Pivot = new THREE.Group();
    arm2Pivot.position.set(0, 1.32, 0);
    arm1Pivot.add(arm2Pivot);

    const knuckle2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.16, 12),
      gunmetalSteelMat
    );
    knuckle2.rotation.z = Math.PI / 2;
    arm2Pivot.add(knuckle2);

    const arm2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 1.44, 0.11),
      paintedBlueSteelMat
    );
    arm2.position.y = 0.72;
    arm2.castShadow = true;
    arm2Pivot.add(arm2);

    // Steel delivery pipe + mounting clamps along arm2
    const steelPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, 1.46, 12),
      castIronMat
    );
    steelPipe.position.set(0.085, 0.72, 0);
    arm2Pivot.add(steelPipe);

    [0.35, 0.85, 1.28].forEach((py) => {
      const clamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.045, 0.095),
        gunmetalSteelMat
      );
      clamp.position.set(0.04, py, 0);
      arm2Pivot.add(clamp);
    });

    // Steel 90-degree elbow nozzle collar at tip
    const tipElbow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, 0.13, 14),
      gunmetalSteelMat
    );
    tipElbow.position.set(0.04, 1.46, 0);
    arm2Pivot.add(tipElbow);

    // Initial boom posture reaching out over the pour zone
    turret.rotation.y = -0.34;
    arm1Pivot.rotation.x = 0.34;
    arm2Pivot.rotation.x = 1.68;

    const tipMarker = new THREE.Object3D();
    tipMarker.position.set(0.04, 1.48, 0);
    arm2Pivot.add(tipMarker);

    // --- 2. FOOTER-ONLY FORMWORK SLAB (Sits below machine at footer) ---
    const slabGroup = new THREE.Group();
    slabGroup.position.set(-0.28, -3.5, 0.12);
    scene.add(slabGroup);

    const bedW = 1.95;
    const bedD = 1.55;
    const wallH = 0.24;
    const wallT = 0.06;

    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(bedW, 0.04, bedD),
      gunmetalSteelMat
    );
    basePlate.position.y = 0.02;
    basePlate.receiveShadow = true;
    slabGroup.add(basePlate);

    // Steel rebar mesh inside the footer formwork
    const rebarGroup = new THREE.Group();
    rebarGroup.position.y = 0.055;
    for (let x = -0.75; x <= 0.75; x += 0.3) {
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, bedD - 0.14, 6),
        castIronMat
      );
      bar.rotation.x = Math.PI / 2;
      bar.position.x = x;
      rebarGroup.add(bar);
    }
    for (let z = -0.55; z <= 0.55; z += 0.275) {
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, bedW - 0.14, 6),
        castIronMat
      );
      bar.rotation.z = Math.PI / 2;
      bar.position.z = z;
      rebarGroup.add(bar);
    }
    slabGroup.add(rebarGroup);

    const frontWall = new THREE.Mesh(
      new THREE.BoxGeometry(bedW, wallH, wallT),
      formworkTimberMat
    );
    frontWall.position.set(0, wallH / 2, bedD / 2 - wallT / 2);
    frontWall.castShadow = true;
    frontWall.receiveShadow = true;
    slabGroup.add(frontWall);

    const backWall = frontWall.clone();
    backWall.position.z = -bedD / 2 + wallT / 2;
    slabGroup.add(backWall);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallT, wallH, bedD - wallT * 2),
      formworkTimberMat
    );
    leftWall.position.set(-bedW / 2 + wallT / 2, wallH / 2, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    slabGroup.add(leftWall);

    const rightWall = leftWall.clone();
    rightWall.position.x = bedW / 2 - wallT / 2;
    slabGroup.add(rightWall);

    // Accumulating concrete inside the footer formwork
    const innerW = bedW - wallT * 2 - 0.02;
    const innerD = bedD - wallT * 2 - 0.02;
    const concreteSlab = new THREE.Mesh(
      new THREE.BoxGeometry(innerW, 0.19, innerD),
      wetConcreteMat
    );
    concreteSlab.position.set(0, 0.04, 0);
    concreteSlab.scale.set(0.2, 0.05, 0.2);
    concreteSlab.receiveShadow = true;
    slabGroup.add(concreteSlab);

    const pourMound = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.42, 0.09, 24),
      wetConcreteMat
    );
    pourMound.position.set(0, 0.07, 0);
    pourMound.receiveShadow = true;
    slabGroup.add(pourMound);

    const rippleRing = new THREE.Mesh(
      new THREE.RingGeometry(0.06, 0.11, 24),
      new THREE.MeshBasicMaterial({
        color: 0xc2c8ce,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      })
    );
    rippleRing.rotation.x = -Math.PI / 2;
    rippleRing.position.set(0, 0.12, 0);
    slabGroup.add(rippleRing);

    // --- 3. FLEXIBLE RUBBER HOSE & CONTINUOUS DOWNWARD CONCRETE STREAM ---
    const hoseStart = new THREE.Vector3();
    const hoseEnd = new THREE.Vector3(-0.28, 1.32, 0.12);

    const hoseMesh = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 1.8, 0),
          new THREE.Vector3(-0.15, 1.55, 0.05),
          hoseEnd,
        ]),
        12,
        0.056,
        12,
        false
      ),
      rubberHoseMat
    );
    hoseMesh.castShadow = true;
    scene.add(hoseMesh);

    // Steel nozzle coupling at end of rubber hose
    const nozzleCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.064, 0.058, 0.1, 14),
      gunmetalSteelMat
    );
    scene.add(nozzleCuff);

    // Continuous downward concrete stream (wider for clear visibility)
    const streamGeo = new THREE.CylinderGeometry(0.05, 0.072, 1.0, 16, 14);
    const streamBasePos = Float32Array.from(streamGeo.attributes.position.array);
    const streamMesh = new THREE.Mesh(streamGeo, streamConcreteMat);
    streamMesh.castShadow = true;
    scene.add(streamMesh);

    // Scroll tracking
    let scrollProgress = 0;
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      const nextAspect = w / h;
      const nextTargetHFov = (w < 165 ? 36 : 30) * (Math.PI / 180);
      const nextVFov =
        (2 *
          Math.atan(Math.tan(nextTargetHFov / 2) / Math.max(nextAspect, 0.12)) *
          180) /
        Math.PI;
      camera.fov = Math.min(Math.max(nextVFov, 32), 105);
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();
    let lastPhase: PourPhase = 'POURING';

    const animate = () => {
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      // Phases:
      // 0.00 - 0.76: Continuous downward pour (NO slab under machine — pours downward!)
      // 0.76 - 0.95: Approaching footer -> slab rises into frame & fills with wet concrete
      // 0.95 - 1.00: At footer -> stream stops, slab levels smoothly into finished concrete
      const slabReveal =
        scrollProgress < 0.76
          ? 0
          : Math.min((scrollProgress - 0.76) / 0.12, 1);

      const slabFill =
        scrollProgress < 0.76
          ? 0
          : Math.min((scrollProgress - 0.76) / 0.2, 1);

      const pourFactor =
        scrollProgress < 0.88
          ? 1
          : Math.max(0, 1 - (scrollProgress - 0.88) / 0.08);

      const nextPhase: PourPhase =
        scrollProgress >= 0.95
          ? 'FINISHED'
          : scrollProgress >= 0.76
          ? 'FILLING'
          : 'POURING';
      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        setPhase(nextPhase);
      }

      // Position footer slab well below the machine (-1.65 at footer, hidden below -4.2 while scrolling)
      const targetSlabY = -1.65;
      slabGroup.visible = slabReveal > 0.01;
      slabGroup.position.y = targetSlabY - 2.6 * (1 - slabReveal);
      shadowPlane.position.y = slabGroup.position.y;
      shadowPlane.visible = slabReveal > 0.3;

      // Subtle calm mechanical boom movement
      const boomSway = prefersReducedMotion ? 0 : Math.sin(t * 0.55) * 0.03 * pourFactor;
      const boomLift = (1 - pourFactor) * 0.14;
      turret.rotation.y = -0.34 + boomSway;
      arm1Pivot.rotation.x = 0.34 - boomLift * 0.45;
      arm2Pivot.rotation.x = 1.68 - boomLift;

      // Update rubber hose from boom tip to nozzle
      scene.updateMatrixWorld();
      tipMarker.getWorldPosition(hoseStart);

      const nozzleSwayX = prefersReducedMotion
        ? 0
        : Math.sin(t * 1.15) * 0.024 * pourFactor;
      const nozzleSwayZ = prefersReducedMotion
        ? 0
        : Math.cos(t * 0.95) * 0.018 * pourFactor;

      hoseEnd.set(
        -0.28 + nozzleSwayX,
        2.42 + boomLift * 0.35,
        0.12 + nozzleSwayZ
      );

      const midPoint = new THREE.Vector3(
        (hoseStart.x + hoseEnd.x) * 0.5 + nozzleSwayX * 0.5,
        (hoseStart.y + hoseEnd.y) * 0.5 - 0.15,
        (hoseStart.z + hoseEnd.z) * 0.5
      );

      hoseMesh.geometry.dispose();
      hoseMesh.geometry = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([hoseStart, midPoint, hoseEnd]),
        12,
        0.056,
        12,
        false
      );

      nozzleCuff.position.copy(hoseEnd);

      // Update footer slab fill & levelling
      const slabScaleY = 0.05 + slabFill * 0.95;
      const spreadRatio = 0.25 + slabFill * 0.75;
      concreteSlab.scale.set(spreadRatio, slabScaleY, spreadRatio);
      concreteSlab.position.y = 0.04 + (0.19 * slabScaleY) / 2;

      pourMound.scale.set(
        0.65 + slabFill * 0.6,
        Math.max(0.02, pourFactor),
        0.65 + slabFill * 0.6
      );
      pourMound.position.y = 0.04 + 0.19 * slabScaleY;
      pourMound.visible = slabReveal > 0.2 && pourFactor > 0.04;

      // Transition concrete gloss from wet pour to levelled finish at footer
      wetConcreteMat.roughness = 0.16 + (1 - pourFactor) * 0.42;

      // Stream target: pours ALL THE WAY DOWN below the machine (-4.2) when scrolling, or lands on rising slab at footer
      const slabSurfaceY = slabGroup.position.y + 0.04 + 0.19 * slabScaleY + 0.02;
      const streamBottomY = slabReveal > 0.1 ? Math.max(-4.2, slabSurfaceY) : -4.2;
      const streamHeight = Math.max(0.05, hoseEnd.y - streamBottomY);

      if (pourFactor > 0.02 && !prefersReducedMotion) {
        streamMesh.visible = true;
        streamMesh.position.set(
          hoseEnd.x,
          streamBottomY + streamHeight / 2,
          hoseEnd.z
        );
        streamMesh.scale.set(pourFactor, streamHeight, pourFactor);

        // Continuous downward fluid ripple deformation
        const posAttr = streamGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
          const bx = streamBasePos[i * 3];
          const by = streamBasePos[i * 3 + 1];
          const bz = streamBasePos[i * 3 + 2];
          const wave = Math.sin(by * 14 - t * 10.5) * 0.012;
          posAttr.setXYZ(i, bx + wave, by, bz + wave * 0.75);
        }
        posAttr.needsUpdate = true;
        streamGeo.computeVertexNormals();

        // Ripple ring appears once stream hits the footer slab
        if (slabReveal > 0.45) {
          const pulse = (t * 1.4) % 1;
          rippleRing.visible = true;
          rippleRing.position.set(0, 0.04 + 0.19 * slabScaleY + 0.015, 0);
          rippleRing.scale.setScalar(0.6 + pulse * 1.7);
          (rippleRing.material as THREE.MeshBasicMaterial).opacity =
            (1 - pulse) * 0.45 * pourFactor;
        } else {
          rippleRing.visible = false;
        }
      } else {
        streamMesh.visible = false;
        rippleRing.visible = false;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', handleResize);
      hoseMesh.geometry.dispose();
      streamGeo.dispose();
      concreteTex.dispose();
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-1 top-[96px] bottom-0 z-30 flex flex-col items-end sm:right-4 sm:top-[175px] lg:right-6 lg:top-[200px]"
    >
      <div
        ref={mountRef}
        className="h-full w-[140px] opacity-90 sm:w-[195px] sm:opacity-95 lg:w-[235px]"
      />

      <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#202326]/15 bg-[#F4F3EF]/85 px-3 py-1 backdrop-blur-sm shadow-sm absolute bottom-4 right-2">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            phase === 'FINISHED'
              ? 'bg-[#202326]'
              : 'bg-[#1D70B6] animate-pulse'
          }`}
        />
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#202326]">
          {phase === 'POURING'
            ? 'POURING DOWNWARD'
            : phase === 'FILLING'
            ? 'FILLING SLAB'
            : 'SLAB FINISHED'}
        </span>
      </div>
    </aside>
  );
}
