import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import { Canvas, extend, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial, raycast as meshLineRaycast } from "meshline";
import * as THREE from "three";
import { profile } from "../data/portfolioConfig.js";
import LanyardFallback from "./LanyardFallback.jsx";

extend({ MeshLineGeometry, MeshLineMaterial });

const CARD_WIDTH = 2.2;
const CARD_HEIGHT = 3.2;
const CARD_DEPTH = 0.06;
const CARD_HOOK_OFFSET = 0.05;
const JOINT_SPAN = 0.75;

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function drawAvatarPlaceholder(context, x, y, width, height, name) {
  const gradient = context.createLinearGradient(x, y, x + width, y + height);
  gradient.addColorStop(0, "#1d4ed8");
  gradient.addColorStop(1, "#0b1220");
  context.fillStyle = gradient;
  context.fillRect(x, y, width, height);
  context.fillStyle = "rgba(96,165,250,.22)";
  context.beginPath(); context.arc(x + width / 2, y + height * 0.38, width * 0.17, 0, Math.PI * 2); context.fill();
  context.beginPath(); context.ellipse(x + width / 2, y + height * 1.02, width * 0.34, height * 0.38, 0, Math.PI, Math.PI * 2); context.fill();
  const initials = name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "ID";
  context.fillStyle = "#f8fbff";
  context.font = "800 74px Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(initials, x + width / 2, y + height * 0.83);
}

function makeBandTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  context.fillStyle = "#090d16";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "rgba(59,130,246,.08)";
  for (let x = 0; x < canvas.width; x += 16) context.fillRect(x, 0, 2, canvas.height);
  context.fillStyle = "#2563eb";
  context.fillRect(0, 0, canvas.width, 5);
  context.fillRect(0, canvas.height - 5, canvas.width, 5);
  context.fillStyle = "#f8fafc";
  context.font = "800 44px Arial, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "middle";
  const label = profile.lanyardBandText || "DEVELOPER  •  PORTFOLIO  •  ";
  const phraseWidth = context.measureText(label).width;
  for (let x = 12; x < canvas.width + phraseWidth; x += phraseWidth) {
    context.fillText(label, x, canvas.height / 2, phraseWidth + 8);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function makeCardTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1536;
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.repeat.set(1, 1);
  texture.offset.set(0, 0);
  texture.needsUpdate = true;

  context.fillStyle = "#0f172a";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const glow = context.createRadialGradient(850, 80, 10, 850, 80, 640);
  glow.addColorStop(0, "rgba(37,99,235,.34)");
  glow.addColorStop(1, "rgba(37,99,235,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "rgba(37,99,235,.26)";
  context.beginPath(); context.moveTo(0, 0); context.lineTo(250, 0); context.lineTo(0, 260); context.closePath(); context.fill();
  context.fillStyle = "rgba(34,211,238,.16)";
  context.beginPath(); context.moveTo(1024, 1080); context.lineTo(1024, 1536); context.lineTo(650, 1536); context.closePath(); context.fill();
  context.strokeStyle = "rgba(148,197,255,.22)";
  context.lineWidth = 3;
  roundRect(context, 28, 28, 968, 1480, 44);
  context.stroke();

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#f8fbff";
  context.font = "900 92px Arial, sans-serif";
  context.fillText("DEVELOPER", 512, 160, 880);
  context.fillStyle = "#93c5fd";
  context.font = "700 32px Arial, sans-serif";
  context.fillText("CREATIVE TECH", 512, 236);

  const photoBox = { x: 232, y: 280, width: 560, height: 680, radius: 42 };
  context.save();
  roundRect(context, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
  context.clip();
  drawAvatarPlaceholder(context, photoBox.x, photoBox.y, photoBox.width, photoBox.height, profile.name);
  context.restore();
  context.save();
  context.shadowColor = "rgba(59,130,246,.85)";
  context.shadowBlur = 30;
  context.strokeStyle = "#3b82f6";
  context.lineWidth = 10;
  roundRect(context, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
  context.stroke();
  context.restore();

  context.fillStyle = "#1d4ed8";
  roundRect(context, 100, 1000, 824, 188, 34);
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = "900 68px Arial, sans-serif";
  context.fillText(profile.name.toUpperCase(), 512, 1094, 750);

  context.fillStyle = "#dbeafe";
  context.font = "800 42px Arial, sans-serif";
  context.fillText("PORTFOLIO", 410, 1308);
  context.fillStyle = "#90a4c1";
  context.font = "600 24px Arial, sans-serif";
  context.fillText("PERSONAL ID  /  2026", 410, 1354);

  const barcodeX = 742;
  let cursorX = barcodeX;
  for (let index = 0; index < 18; index += 1) {
    const width = index % 4 === 0 ? 8 : index % 3 === 0 ? 5 : 3;
    context.fillStyle = index % 5 === 0 ? "#60a5fa" : "#dbeafe";
    context.fillRect(cursorX, 1280, width, 132);
    cursorX += width + (index % 2 ? 5 : 3);
  }

  texture.needsUpdate = true;
  if (profile.lanyardPhoto) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      context.save();
      roundRect(context, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
      context.clip();
      const targetAspect = photoBox.width / photoBox.height;
      const sourceAspect = img.naturalWidth / img.naturalHeight;
      let cropWidth = img.naturalWidth;
      let cropHeight = img.naturalHeight;
      if (sourceAspect > targetAspect) cropWidth = cropHeight * targetAspect;
      else cropHeight = cropWidth / targetAspect;
      const zoom = 1.4;
      cropWidth /= zoom;
      cropHeight /= zoom;
      const focusX = img.naturalWidth * 0.34;
      const focusY = img.naturalHeight * 0.46;
      const cropX = THREE.MathUtils.clamp(focusX - cropWidth / 2, 0, img.naturalWidth - cropWidth);
      const cropY = THREE.MathUtils.clamp(focusY - cropHeight * 0.54, 0, img.naturalHeight - cropHeight);
      context.drawImage(img, cropX, cropY, cropWidth, cropHeight, photoBox.x, photoBox.y, photoBox.width, photoBox.height);
      context.restore();

      context.save();
      context.shadowColor = "rgba(59,130,246,.85)";
      context.shadowBlur = 30;
      context.strokeStyle = "#3b82f6";
      context.lineWidth = 10;
      roundRect(context, photoBox.x, photoBox.y, photoBox.width, photoBox.height, photoBox.radius);
      context.stroke();
      context.restore();
      texture.needsUpdate = true;
    };
    img.onerror = () => { texture.needsUpdate = true; };
    img.src = profile.lanyardPhoto;
  }
  return texture;
}

function ParticleStars() {
  const geometry = useMemo(() => {
    const positions = new Float32Array(120 * 3);
    for (let index = 0; index < 120; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.8 + Math.random() * 6;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = Math.sin(angle) * radius;
      positions[index * 3 + 2] = Math.random() * 7 - 3.5;
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return result;
  }, []);
  return <points geometry={geometry}><pointsMaterial color="#bfd7ff" size={0.016} transparent opacity={0.34} sizeAttenuation depthWrite={false} /></points>;
}

function RopeLink({ a, b, anchorA, anchorB, length }) {
  useRopeJoint(a, b, [anchorA, anchorB, length]);
  return null;
}

function SphericalLink({ a, b, anchorA, anchorB }) {
  useSphericalJoint(a, b, [anchorA, anchorB]);
  return null;
}

function Band({ fixed, j1, j2, j3, card }) {
  const geometryRef = useRef(null);
  const bandTexture = useMemo(() => makeBandTexture(), []);
  const bandMaterial = useMemo(() => new MeshLineMaterial({
    lineWidth: 0.32,
    useMap: 1,
    map: bandTexture,
    repeat: new THREE.Vector2(-3, 1),
    resolution: new THREE.Vector2(1000, 760),
    sizeAttenuation: 1,
    color: "#ffffff",
  }), [bandTexture]);
  const drawingBufferSize = useMemo(() => new THREE.Vector2(), []);
  const hookOffset = useMemo(() => new THREE.Vector3(0, CARD_HEIGHT / 2 + CARD_HOOK_OFFSET, 0), []);
  const cardQuaternion = useMemo(() => new THREE.Quaternion(), []);

  useFrame(({ gl }) => {
    if (!geometryRef.current || !fixed.current || !j1.current || !j2.current || !j3.current || !card.current) return;
    gl.getDrawingBufferSize(drawingBufferSize);
    bandMaterial.resolution.copy(drawingBufferSize);

    const cardPosition = card.current.translation();
    const rotation = card.current.rotation();
    cardQuaternion.set(rotation.x, rotation.y, rotation.z, rotation.w);
    hookOffset.set(0, CARD_HEIGHT / 2 + CARD_HOOK_OFFSET, 0).applyQuaternion(cardQuaternion);
    const cardAttachment = new THREE.Vector3(cardPosition.x, cardPosition.y, cardPosition.z).add(hookOffset);
    const bodyPoint = (body) => {
      const position = body.current.translation();
      return new THREE.Vector3(position.x, position.y, position.z);
    };
    const curve = new THREE.CatmullRomCurve3([
      cardAttachment,
      bodyPoint(j3),
      bodyPoint(j2),
      bodyPoint(j1),
      bodyPoint(fixed),
    ], false, "centripetal", 0.5);
    geometryRef.current.setPoints(curve.getPoints(32));
  });

  return <mesh raycast={meshLineRaycast} frustumCulled={false}>
    <meshLineGeometry ref={geometryRef} />
    <primitive object={bandMaterial} attach="material" />
  </mesh>;
}

function BadgePhysics({ onCardRendered }) {
  const fixed = useRef(null);
  const j1 = useRef(null);
  const j2 = useRef(null);
  const j3 = useRef(null);
  const card = useRef(null);
  const [dragged, setDragged] = useState(false);
  const dragState = useRef({
    active: false,
    target: new THREE.Vector3(),
    offset: new THREE.Vector3(),
    previous: new THREE.Vector3(),
    velocity: new THREE.Vector3(),
    releasePending: false,
  });
  const dragPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const rayPoint = useMemo(() => new THREE.Vector3(), []);
  const nextPosition = useMemo(() => new THREE.Vector3(), []);

  const updatePointerTarget = (event) => {
    const hit = event.ray.intersectPlane(dragPlane, rayPoint);
    if (hit) dragState.current.target.copy(hit);
  };

  const handlePointerDown = (event) => {
    event.stopPropagation();
    if (!card.current) return;
    updatePointerTarget(event);
    const position = card.current.translation();
    dragState.current.offset.set(position.x - dragState.current.target.x, position.y - dragState.current.target.y, 0);
    nextPosition.copy(dragState.current.target).add(dragState.current.offset);
    dragState.current.previous.copy(nextPosition);
    dragState.current.velocity.set(0, 0, 0);
    dragState.current.active = true;
    dragState.current.releasePending = false;
    setDragged(true);
    event.target.setPointerCapture?.(event.pointerId);
    document.body.style.cursor = "grabbing";
  };

  const handlePointerMove = (event) => {
    if (!dragState.current.active) return;
    event.stopPropagation();
    updatePointerTarget(event);
  };

  const handlePointerUp = (event) => {
    if (!dragState.current.active) return;
    event.stopPropagation();
    dragState.current.active = false;
    dragState.current.releasePending = true;
    setDragged(false);
    if (event.target.hasPointerCapture?.(event.pointerId)) event.target.releasePointerCapture(event.pointerId);
    document.body.style.cursor = "";
  };

  useFrame((_, delta) => {
    if (!card.current) return;
    if (dragged && dragState.current.active) {
      nextPosition.copy(dragState.current.target).add(dragState.current.offset);
      dragState.current.velocity.subVectors(nextPosition, dragState.current.previous).multiplyScalar(1 / Math.max(delta, 1 / 120)).clampLength(0, 18);
      card.current.setNextKinematicTranslation(nextPosition);
      dragState.current.previous.copy(nextPosition);
      return;
    }
    if (dragState.current.releasePending) {
      card.current.setLinvel(dragState.current.velocity, true);
      card.current.setAngvel({ x: 0, y: 0, z: THREE.MathUtils.clamp(dragState.current.velocity.x * 0.045, -1.8, 1.8) }, true);
      dragState.current.releasePending = false;
    }
  });

  const cardTexture = useMemo(() => makeCardTexture(), []);

  return <>
    <RigidBody ref={fixed} type="fixed" position={[0, 3.8, 0]} colliders={false} />
    <RigidBody ref={j1} position={[0, 3.0, 0]} colliders={false} mass={0.14} linearDamping={4} angularDamping={4} canSleep={false}>
      <BallCollider args={[0.075]} />
    </RigidBody>
    <RigidBody ref={j2} position={[0, 2.2, 0]} colliders={false} mass={0.14} linearDamping={4} angularDamping={4} canSleep={false}>
      <BallCollider args={[0.075]} />
    </RigidBody>
    <RigidBody ref={j3} position={[0, 1.4, 0]} colliders={false} mass={0.14} linearDamping={4} angularDamping={4} canSleep={false}>
      <BallCollider args={[0.075]} />
    </RigidBody>
    <RigidBody ref={card} type={dragged ? "kinematicPosition" : "dynamic"} position={[0, 0.2, 0]} colliders={false} mass={0.8} linearDamping={0.7} angularDamping={1.4} canSleep={false} enabledRotations={[false, false, true]}>
      <RoundedBox
        args={[CARD_WIDTH, CARD_HEIGHT, CARD_DEPTH]}
        radius={0.12}
        smoothness={4}
        castShadow
        receiveShadow
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <meshStandardMaterial attach="material-0" color="#0f172a" roughness={0.25} metalness={0.1} />
        <meshStandardMaterial attach="material-1" color="#18243a" roughness={0.25} metalness={0.1} />
        <mesh position={[0, 0, CARD_DEPTH / 2 + 0.002]} raycast={() => null} onAfterRender={onCardRendered}>
          <planeGeometry args={[CARD_WIDTH - 0.24, CARD_HEIGHT - 0.24]} />
          <meshStandardMaterial map={cardTexture} color="#ffffff" roughness={0.25} metalness={0.1} side={THREE.DoubleSide} transparent={false} />
        </mesh>
        <mesh position={[0, 0, -CARD_DEPTH / 2 - 0.002]} rotation={[0, Math.PI, 0]} raycast={() => null}>
          <planeGeometry args={[CARD_WIDTH - 0.24, CARD_HEIGHT - 0.24]} />
          <meshStandardMaterial map={cardTexture} color="#ffffff" roughness={0.25} metalness={0.1} side={THREE.DoubleSide} transparent={false} />
        </mesh>
      </RoundedBox>
      <CuboidCollider args={[CARD_WIDTH / 2, CARD_HEIGHT / 2, CARD_DEPTH / 2]} />
      <mesh position={[0, CARD_HEIGHT / 2 - 0.035, 0.075]}>
        <boxGeometry args={[0.28, 0.14, 0.1]} />
        <meshStandardMaterial color="#9caec4" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, CARD_HEIGHT / 2 + CARD_HOOK_OFFSET, 0.07]}>
        <torusGeometry args={[0.105, 0.025, 12, 32]} />
        <meshStandardMaterial color="#d4dce8" metalness={0.85} roughness={0.2} />
      </mesh>
    </RigidBody>

    <RopeLink a={fixed} b={j1} anchorA={[0, 0, 0]} anchorB={[0, 0, 0]} length={JOINT_SPAN} />
    <RopeLink a={j1} b={j2} anchorA={[0, 0, 0]} anchorB={[0, 0, 0]} length={JOINT_SPAN} />
    <RopeLink a={j2} b={j3} anchorA={[0, 0, 0]} anchorB={[0, 0, 0]} length={JOINT_SPAN} />
    <SphericalLink a={j3} b={card} anchorA={[0, 0, 0]} anchorB={[0, 1.65, 0]} />
    <Band fixed={fixed} j1={j1} j2={j2} j3={j3} card={card} />
  </>;
}

function Scene({ onCardRendered }) {
  return <>
    <color attach="background" args={["#03050a"]} />
    <ambientLight intensity={1.5} />
    <directionalLight position={[5, 5, 5]} intensity={2} color="#f8fbff" castShadow />
    <pointLight position={[-2.8, 1.3, 2.5]} intensity={18} distance={10} color="#2563eb" />
    <pointLight position={[2.6, -1.7, 1.5]} intensity={10} distance={8} color="#22d3ee" />
    <Suspense fallback={null}>
      <Environment preset="city" background={false} resolution={128}>
        <Lightformer intensity={4} color="#dbeafe" position={[0, 5, -5]} scale={[8, 3, 1]} />
        <Lightformer intensity={2.5} color="#38bdf8" position={[-4, 1, 3]} scale={[4, 6, 1]} />
      </Environment>
    </Suspense>
    <Physics gravity={[0, -9.81, 0]} timeStep={1 / 60} interpolate>
      <BadgePhysics onCardRendered={onCardRendered} />
    </Physics>
    <ParticleStars />
  </>;
}

export default function Lanyard() {
  const [ready, setReady] = useState(false);
  const firstCardRender = useRef(false);
  const markCardRendered = useCallback(() => {
    if (firstCardRender.current) return;
    firstCardRender.current = true;
    setReady(true);
  }, []);
  const handleCreated = useCallback(({ gl }) => {
    gl.setClearColor("#03050a", 1);
    gl.domElement.addEventListener("webglcontextlost", (event) => { event.preventDefault(); firstCardRender.current = false; setReady(false); });
    gl.domElement.addEventListener("webglcontextrestored", () => { firstCardRender.current = false; });
  }, []);
  return <div className="lanyard-stage" aria-label="Kartu ID 3D dapat ditarik dengan pointer">
    <div className="lanyard-halo" />
    <Canvas camera={{ position: [0, 0.5, 9], fov: 35 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "high-performance", alpha: false }} onCreated={handleCreated} fallback={<LanyardFallback />}>
      <Scene onCardRendered={markCardRendered} />
    </Canvas>
    <div className={`lanyard-fallback-layer ${ready ? "is-ready" : ""}`} aria-hidden={ready}><LanyardFallback /></div>
    <span className="lanyard-instruction"><span className="cursor-hint">↔</span> Geser kartu</span>
  </div>;
}
