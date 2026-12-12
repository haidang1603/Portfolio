import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { profileData, uiCopy } from '../../data/portfolioData';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewport } from '../../hooks/useInViewport';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface LanyardCard3DProps {
  heroRef: React.RefObject<HTMLElement | null>;
}

const CANVAS_CAMERA = { position: [0, 0, 6.2] as [number, number, number], fov: 44 };
const CANVAS_GL = { antialias: true, powerPreference: 'high-performance' as const, alpha: true };
const CANVAS_STYLE = { pointerEvents: 'none' as const };
const SPARKLES_SCALE: [number, number, number] = [10, 6.5, 2.5];
const CANVAS_DPR: [number, number] = [1, 2];

function emitCursorLabel(label: string | null) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<string | null>('portfolio-cursor', { detail: label }));
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function paintFrontCardCanvas(canvas: HTMLCanvasElement, avatarImg?: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bg = ctx.createLinearGradient(0, 0, 512, 768);
  bg.addColorStop(0, '#0A1730');
  bg.addColorStop(0.55, '#060F22');
  bg.addColorStop(1, '#030712');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 768);

  const aura = ctx.createRadialGradient(256, 360, 24, 256, 360, 250);
  aura.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
  aura.addColorStop(0.55, 'rgba(59, 130, 246, 0.1)');
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 512, 768);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.065)';
  ctx.lineWidth = 1;
  for (let x = 32; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 768);
    ctx.stroke();
  }
  for (let y = 32; y < 768; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  drawRoundedRect(ctx, 18, 18, 476, 732, 28);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();

  drawRoundedRect(ctx, 212, 34, 88, 18, 9);
  ctx.fillStyle = '#03060E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 18px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('ID // 1603-VN', 44, 94);

  ctx.fillStyle = 'rgba(241, 245, 249, 0.58)';
  ctx.font = '600 16px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('WEB DEV', 468, 94);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F1F5F9';
  ctx.font = '800 40px sans-serif';
  ctx.fillText('LÊ HẢI ĐĂNG', 256, 152);

  drawRoundedRect(ctx, 64, 182, 384, 380, 24);
  ctx.fillStyle = '#071329';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.save();
  drawRoundedRect(ctx, 64, 182, 384, 380, 24);
  ctx.clip();

  if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
    const frameW = 384;
    const frameH = 380;
    const imgRatio = avatarImg.naturalWidth / avatarImg.naturalHeight;
    const frameRatio = frameW / frameH;
    let drawW = frameW;
    let drawH = frameH;
    let offsetX = 64;
    let offsetY = 182;

    if (imgRatio > frameRatio) {
      drawH = frameH;
      drawW = frameH * imgRatio;
      offsetX = 64 - (drawW - frameW) / 2;
    } else {
      drawW = frameW;
      drawH = frameW / imgRatio;
      offsetY = 182 - (drawH - frameH) / 2;
    }
    ctx.drawImage(avatarImg, offsetX, offsetY, drawW, drawH);

    const bottomFade = ctx.createLinearGradient(0, 440, 0, 562);
    bottomFade.addColorStop(0, 'rgba(4, 8, 20, 0)');
    bottomFade.addColorStop(1, 'rgba(4, 8, 20, 0.88)');
    ctx.fillStyle = bottomFade;
    ctx.fillRect(64, 440, 384, 122);
  } else {
    const rimGrad = ctx.createRadialGradient(256, 320, 30, 256, 360, 210);
    rimGrad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    rimGrad.addColorStop(1, 'rgba(4, 8, 20, 0.92)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(64, 182, 384, 380);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '800 84px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LHĐ', 256, 385);
  }

  ctx.fillStyle = 'rgba(4, 8, 20, 0.84)';
  ctx.fillRect(64, 518, 384, 44);
  ctx.fillStyle = '#38BDF8';
  ctx.font = '600 15px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GITHUB.COM/HAIDANG1603', 256, 545);

  ctx.restore();

  drawRoundedRect(ctx, 56, 588, 400, 56, 16);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(profileData.roleBadge, 256, 622);

  ctx.fillStyle = 'rgba(241, 245, 249, 0.45)';
  for (let i = 0; i < 34; i++) {
    const w = i % 3 === 0 ? 5 : 2;
    ctx.fillRect(92 + i * 10, 678, w, 34);
  }
}

function createFrontCardTexture(): {
  texture: THREE.CanvasTexture;
  cancelLoad: () => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;

  paintFrontCardCanvas(canvas);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  let disposed = false;
  const img = new Image();
  img.onload = () => {
    if (disposed) return;
    paintFrontCardCanvas(canvas, img);
    texture.needsUpdate = true;
  };
  img.src = profileData.avatarPath;

  return {
    texture,
    cancelLoad: () => {
      disposed = true;
    },
  };
}

function createBackCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#040814';
    ctx.fillRect(0, 0, 512, 768);

    drawRoundedRect(ctx, 18, 18, 476, 732, 28);
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(256, 290, 86, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 42px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LHĐ', 256, 304);

    ctx.fillStyle = '#F1F5F9';
    ctx.font = '700 28px sans-serif';
    ctx.fillText('LÊ HẢI ĐĂNG', 256, 434);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 17px monospace';
    ctx.fillText('REACT · TS · THREE.JS', 256, 474);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '600 16px monospace';
    ctx.fillText('GITHUB.COM/HAIDANG1603', 256, 514);

    drawRoundedRect(ctx, 106, 560, 300, 48, 24);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.18)';
    ctx.fill();
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#60A5FA';
    ctx.font = '600 17px monospace';
    ctx.fillText('CREATIVE WEB DEV', 256, 590);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

const STRAP_SEGMENTS = 22;

interface LanyardGpuAssets {
  strapGeometry: THREE.BufferGeometry;
  frontTexture: THREE.CanvasTexture;
  backTexture: THREE.CanvasTexture;
  cardMaterials: THREE.MeshStandardMaterial[];
  cancelAvatarLoad: () => void;
}

function buildLanyardGpuAssets(): LanyardGpuAssets {
  const strapGeometry = new THREE.BufferGeometry();
  const vertexCount = (STRAP_SEGMENTS + 1) * 2;
  const positions = new Float32Array(vertexCount * 3);
  const indices: number[] = [];

  for (let i = 0; i < STRAP_SEGMENTS; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  strapGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  strapGeometry.setIndex(indices);

  const frontResult = createFrontCardTexture();
  const backTexture = createBackCardTexture();

  const sideMat = new THREE.MeshStandardMaterial({
    color: '#0C1E3E',
    metalness: 0.72,
    roughness: 0.25,
    emissive: new THREE.Color('#2563EB'),
    emissiveIntensity: 0.14,
  });
  const frontMat = new THREE.MeshStandardMaterial({
    map: frontResult.texture,
    roughness: 0.24,
    metalness: 0.2,
  });
  const backMat = new THREE.MeshStandardMaterial({
    map: backTexture,
    roughness: 0.28,
    metalness: 0.2,
  });

  return {
    strapGeometry,
    frontTexture: frontResult.texture,
    backTexture,
    cardMaterials: [sideMat, sideMat, sideMat, sideMat, frontMat, backMat],
    cancelAvatarLoad: frontResult.cancelLoad,
  };
}

function LanyardRig({
  isMobile,
  heroElement,
  cursorLabel,
}: {
  isMobile: boolean;
  heroElement: HTMLElement | null;
  cursorLabel: string;
}) {
  const cardGroupRef = useRef<THREE.Group | null>(null);
  const anchorMountRef = useRef<THREE.Mesh | null>(null);
  const { camera, viewport, size } = useThree();

  const [gpuAssets, setGpuAssets] = useState<LanyardGpuAssets | null>(null);
  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;

  const isWide = size.width >= 1024;
  const prevWideRef = useRef(isWide);
  const initialAnchorX = isWide ? viewport.width * 0.23 : 0;
  const initialRestY = isWide ? -0.15 : -viewport.height * 0.24;

  const physics = useRef({
    x: initialAnchorX + 0.45,
    y: initialRestY + 0.05,
    vx: -0.9,
    vy: 0.2,
    rx: 0.08,
    ry: 0.24,
    rz: -0.14,
    dragging: false,
    hovering: false,
    targetDragX: initialAnchorX,
    targetDragY: initialRestY,
    initialized: false,
  });

  useEffect(() => {
    const assets = buildLanyardGpuAssets();
    setGpuAssets(assets);
    return () => {
      emitCursorLabel(null);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      assets.cancelAvatarLoad();
      assets.strapGeometry.dispose();
      assets.frontTexture.dispose();
      assets.backTexture.dispose();
      assets.cardMaterials.forEach((m) => m.dispose());
    };
  }, []);

  const p0 = useMemo(() => new THREE.Vector3(0, 3.2, 0), []);
  const p1 = useMemo(() => new THREE.Vector3(0, 1.8, 0.15), []);
  const p2 = useMemo(() => new THREE.Vector3(0, 1.35, 0), []);
  const tmpPt = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!physics.current.dragging) return;
      const el = heroElement ?? document.getElementById('home');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const vp = viewportRef.current;
      if (vp.width <= 0 || vp.height <= 0) return;
      const halfW = vp.width / 2;
      const halfH = vp.height / 2;

      const nextX = THREE.MathUtils.clamp(ndcX * halfW, -halfW + 0.65, halfW - 0.65);
      const nextY = THREE.MathUtils.clamp(ndcY * halfH, -halfH + 0.85, halfH - 0.85);
      if (Number.isFinite(nextX) && Number.isFinite(nextY)) {
        physics.current.targetDragX = nextX;
        physics.current.targetDragY = nextY;
      }
    };

    const stopDragging = () => {
      if (physics.current.dragging) {
        physics.current.dragging = false;
        physics.current.hovering = false;
        emitCursorLabel(null);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
    window.addEventListener('blur', stopDragging);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
      window.removeEventListener('blur', stopDragging);
    };
  }, [heroElement]);

  useFrame(({ clock }, rawDelta) => {
    if (!gpuAssets) return;
    if (viewport.width <= 0 || viewport.height <= 0) return;

    const dt = THREE.MathUtils.clamp(rawDelta, 0.001, 0.033);
    const t = clock.getElapsedTime();
    const s = physics.current;

    const wide = size.width >= 1024;
    const cardScale = wide ? 1 : size.width < 520 ? 0.72 : 0.86;
    const anchorX = wide ? viewport.width * 0.23 : 0;
    const anchorY = viewport.height * 0.5 + 0.15;
    const restX = anchorX;
    const restY = wide ? -0.15 : -viewport.height * 0.24;

    if (prevWideRef.current !== wide) {
      prevWideRef.current = wide;
      s.x = restX;
      s.y = restY;
      s.vx = 0;
      s.vy = 0;
    }

    if (
      !s.initialized ||
      !Number.isFinite(s.x) ||
      !Number.isFinite(s.y) ||
      !Number.isFinite(s.vx) ||
      !Number.isFinite(s.vy)
    ) {
      s.x = restX + (wide ? 0.45 : 0.2);
      s.y = restY + 0.05;
      s.vx = wide ? -0.9 : -0.4;
      s.vy = 0.2;
      s.rx = 0.08;
      s.ry = 0.24;
      s.rz = -0.1;
      s.initialized = true;
    }

    if (anchorMountRef.current) {
      anchorMountRef.current.position.set(anchorX, anchorY - 0.08, 0);
    }

    if (s.dragging) {
      const prevX = s.x;
      const prevY = s.y;
      s.x = THREE.MathUtils.lerp(s.x, s.targetDragX, 0.34);
      s.y = THREE.MathUtils.lerp(s.y, s.targetDragY, 0.34);
      s.vx = THREE.MathUtils.clamp((s.x - prevX) / dt, -18, 18);
      s.vy = THREE.MathUtils.clamp((s.y - prevY) / dt, -18, 18);
      s.ry = THREE.MathUtils.lerp(s.ry, THREE.MathUtils.clamp(s.vx * 0.08, -0.75, 0.75), 0.14);
      s.rz = THREE.MathUtils.lerp(
        s.rz,
        THREE.MathUtils.clamp(-(s.x - anchorX) * 0.12, -0.55, 0.55),
        0.14
      );
      s.rx = THREE.MathUtils.lerp(
        s.rx,
        THREE.MathUtils.clamp((s.y - restY) * 0.08, -0.35, 0.35),
        0.14
      );
    } else {
      const targetRestX = restX + Math.sin(t * 0.85) * 0.045;
      const targetRestY = restY + Math.cos(t * 1.1) * 0.03;

      const stiffness = 14.0;
      const damping = 3.1;

      const ax = (targetRestX - s.x) * stiffness - s.vx * damping;
      const ay = (targetRestY - s.y) * (stiffness * 1.3) - s.vy * (damping * 1.15);

      s.vx = THREE.MathUtils.clamp(s.vx + ax * dt, -18, 18);
      s.vy = THREE.MathUtils.clamp(s.vy + ay * dt, -18, 18);
      s.x = THREE.MathUtils.clamp(s.x + s.vx * dt, -viewport.width, viewport.width);
      s.y = THREE.MathUtils.clamp(s.y + s.vy * dt, -viewport.height, viewport.height);

      const targetRz = -(s.x - anchorX) * 0.16 - s.vx * 0.028;
      const targetRy = Math.sin(t * 0.7) * 0.16 + s.vx * 0.09 + (s.hovering ? 0.18 : 0);
      const targetRx = Math.cos(t * 0.6) * 0.04 + s.vy * 0.05;

      s.rz = THREE.MathUtils.lerp(s.rz, THREE.MathUtils.clamp(targetRz, -0.65, 0.65), 0.12);
      s.ry = THREE.MathUtils.lerp(s.ry, THREE.MathUtils.clamp(targetRy, -0.8, 0.8), 0.09);
      s.rx = THREE.MathUtils.lerp(s.rx, THREE.MathUtils.clamp(targetRx, -0.4, 0.4), 0.09);
    }

    if (cardGroupRef.current) {
      cardGroupRef.current.position.set(s.x, s.y, 0);
      cardGroupRef.current.rotation.set(s.rx, s.ry, s.rz);
      cardGroupRef.current.scale.setScalar(cardScale);
    }

    const clipLocalY = 1.48 * cardScale;
    const clipWorldX = s.x - Math.sin(s.rz) * clipLocalY;
    const clipWorldY = s.y + Math.cos(s.rz) * clipLocalY;

    p0.set(anchorX, anchorY, 0);
    p2.set(clipWorldX, clipWorldY, 0.02);
    p1.set((p0.x + p2.x) * 0.5, (p0.y + p2.y) * 0.5 - 0.25, 0.16);

    const posAttr = gpuAssets.strapGeometry.getAttribute('position') as THREE.BufferAttribute;
    const halfWidth = 0.085;

    for (let i = 0; i <= STRAP_SEGMENTS; i++) {
      const u = i / STRAP_SEGMENTS;
      const inv = 1 - u;
      tmpPt.set(
        inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x,
        inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y,
        inv * inv * p0.z + 2 * inv * u * p1.z + u * u * p2.z
      );

      const twist = u * s.ry * 0.65;
      const dx = Math.cos(twist) * halfWidth;
      const dz = Math.sin(twist) * halfWidth;

      posAttr.setXYZ(i * 2, tmpPt.x - dx, tmpPt.y, tmpPt.z - dz);
      posAttr.setXYZ(i * 2 + 1, tmpPt.x + dx, tmpPt.y, tmpPt.z + dz);
    }
    posAttr.needsUpdate = true;
    gpuAssets.strapGeometry.computeVertexNormals();

    camera.lookAt(0, 0, 0);
  });

  if (!gpuAssets) return null;

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 5]} intensity={1.7} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={1.4} color="#38BDF8" />
      <pointLight position={[3, -2, 2]} intensity={1.1} color="#3B82F6" />

      <mesh ref={anchorMountRef}>
        <cylinderGeometry args={[0.14, 0.14, 0.1, 20]} />
        <meshStandardMaterial color="#0C1E3E" metalness={0.85} roughness={0.25} />
      </mesh>

      <mesh geometry={gpuAssets.strapGeometry} frustumCulled={false}>
        <meshStandardMaterial
          color="#0A1B38"
          emissive="#3B82F6"
          emissiveIntensity={0.2}
          roughness={0.55}
          metalness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group
        ref={cardGroupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          physics.current.hovering = true;
          emitCursorLabel(cursorLabel);
          if (!physics.current.dragging) {
            document.body.style.cursor = 'grab';
          }
        }}
        onPointerOut={() => {
          physics.current.hovering = false;
          if (!physics.current.dragging) {
            emitCursorLabel(null);
            document.body.style.cursor = '';
          }
        }}
        onPointerDown={(e) => {
          const domTarget = e.nativeEvent?.target;
          if (
            domTarget instanceof Element &&
            domTarget.closest('button, a, input, textarea, [role="button"]')
          ) {
            return;
          }
          e.stopPropagation();
          window.getSelection()?.removeAllRanges();
          physics.current.dragging = true;
          physics.current.targetDragX = physics.current.x;
          physics.current.targetDragY = physics.current.y;
          document.body.style.userSelect = 'none';
          document.body.style.cursor = 'grabbing';
        }}
      >
        <mesh position={[0, 1.44, 0]}>
          <boxGeometry args={[0.32, 0.18, 0.1]} />
          <meshStandardMaterial color="#38BDF8" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.32, 0]}>
          <torusGeometry args={[0.09, 0.022, 12, 24]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.18} />
        </mesh>

        <mesh material={gpuAssets.cardMaterials}>
          <boxGeometry args={[1.76, 2.64, 0.045]} />
        </mesh>
      </group>

      <Sparkles
        count={isMobile ? 16 : 40}
        scale={SPARKLES_SCALE}
        size={1.9}
        speed={0.35}
        opacity={0.5}
        color="#38BDF8"
      />
    </>
  );
}

function LanyardLiteFallback() {
  const { lang } = usePortfolio();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 18, ry: px * 22 });
  }, []);

  return (
    <div className="pointer-events-none relative flex h-full w-full items-end justify-center pb-12 lg:items-start lg:justify-end lg:pr-16 lg:pt-20">
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="pointer-events-auto flex flex-col items-center"
      >
        <div className="h-16 w-7 rounded-b-sm border-x border-sky-400/35 bg-gradient-to-b from-[#0A1833] to-[#0D254D] shadow-inner" />
        <div className="h-4 w-10 rounded-md border border-sky-400/60 bg-sky-400/20 shadow-[0_0_16px_rgba(56,189,248,0.3)]" />

        <div
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.2s ease-out',
          }}
          className="cyber-glass mt-1 w-64 rounded-3xl border border-sky-400/45 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        >
          <div className="mx-auto mb-3 h-2.5 w-14 rounded-full border border-sky-400/40 bg-[#040814]" />
          <div className="flex items-center justify-between font-mono text-[10px] text-sky-300">
            <span>ID // 1603-VN</span>
            <span className="text-slate-400">WEB DEV</span>
          </div>
          <h3 className="mt-2 text-center font-display text-2xl font-bold tracking-tight text-white">
            LÊ HẢI ĐĂNG
          </h3>

          <div className="relative mt-3 h-44 overflow-hidden rounded-2xl border border-sky-400/30 bg-[#040814]">
            <img
              src={profileData.avatarPath}
              alt={profileData.fullName}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-[#040814]/85 py-1 text-center font-mono text-[10px] text-sky-300">
              GITHUB.COM/HAIDANG1603
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-sky-400/40 bg-sky-400/12 py-2 text-center font-mono text-[10px] font-semibold text-sky-300">
            {profileData.roleBadge}
          </div>
          <p className="mt-2 text-center font-mono text-[10px] text-slate-500">
            {lang === 'vi' ? 'Chế độ 3D Lite (Hover nghiêng thẻ)' : '3D Lite Mode (Hover to tilt)'}
          </p>
        </div>
      </div>
    </div>
  );
}

function LanyardCanvasView({ heroRef }: LanyardCard3DProps) {
  const { lang, isMobile } = usePortfolio();
  const { ref, isInView } = useInViewport<HTMLDivElement>('120px');
  const [heroElement, setHeroElement] = useState<HTMLElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setHeroElement(heroRef.current ?? document.getElementById('home'));
  }, [heroRef]);

  useEffect(() => {
    if (!canvasEl) return;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };

    canvasEl.addEventListener('webglcontextlost', handleContextLost);
    canvasEl.addEventListener('webglcontextrestored', handleContextRestored);
    return () => {
      canvasEl.removeEventListener('webglcontextlost', handleContextLost);
      canvasEl.removeEventListener('webglcontextrestored', handleContextRestored);
    };
  }, [canvasEl]);

  if (contextLost) {
    return (
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <LanyardLiteFallback />
      </div>
    );
  }

  return (
    <div
      id="lanyard-canvas-wrap"
      ref={ref}
      className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-hidden"
    >
      <WebGLErrorBoundary fallback={<LanyardLiteFallback />}>
        <Canvas
          dpr={CANVAS_DPR}
          frameloop={isInView ? 'always' : 'never'}
          camera={CANVAS_CAMERA}
          gl={CANVAS_GL}
          eventSource={heroElement ?? undefined}
          eventPrefix="client"
          style={CANVAS_STYLE}
          onCreated={({ gl }) => {
            setCanvasEl(gl.domElement);
          }}
          className="h-full w-full"
        >
          <LanyardRig
            isMobile={isMobile}
            heroElement={heroElement}
            cursorLabel={uiCopy.hero.cursorDrag[lang]}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

export function LanyardCard3D({ heroRef }: LanyardCard3DProps) {
  const { liteMode, prefersReducedMotion } = usePortfolio();

  if (liteMode || prefersReducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <LanyardLiteFallback />
      </div>
    );
  }

  return <LanyardCanvasView heroRef={heroRef} />;
}
