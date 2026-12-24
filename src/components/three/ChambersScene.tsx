"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

interface ChambersSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

const COLUMN_Z_POSITIONS = [5, -1, -7, -13, -19, -25];
const COLUMN_X_OFFSET = 4.6;

function createMarbleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#0b0c10";
  ctx.fillRect(0, 0, size, size);

  // Subtle dark marble veining
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    let x = (i * 37) % size;
    let y = 0;
    ctx.moveTo(x, y);
    for (let step = 0; step < 12; step++) {
      x += Math.sin(step * 0.9 + i) * 14;
      y += size / 12;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle =
      i % 4 === 0
        ? "rgba(197, 164, 109, 0.055)"
        : "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = i % 3 === 0 ? 1.4 : 0.7;
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 7);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function ClassicalColumn({
  position,
  marbleTexture,
}: {
  position: [number, number, number];
  marbleTexture: THREE.CanvasTexture | null;
}) {
  return (
    <group position={position}>
      {/* Stepped stone plinth */}
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.38, 0.5, 1.38]} />
        <meshStandardMaterial color="#16181e" roughness={0.62} metalness={0.14} />
      </mesh>
      <mesh position={[0, 0.6, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.14, 0.2, 1.14]} />
        <meshStandardMaterial color="#1d2027" roughness={0.52} metalness={0.16} />
      </mesh>

      {/* Bronze base collar */}
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.48, 0.53, 0.14, 24]} />
        <meshStandardMaterial color="#8a6b3e" roughness={0.32} metalness={0.8} />
      </mesh>

      {/* Main marble column shaft */}
      <mesh position={[0, 4.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.39, 0.46, 7.0, 24]} />
        <meshStandardMaterial
          map={marbleTexture}
          color="#242730"
          roughness={0.44}
          metalness={0.18}
        />
      </mesh>

      {/* Upper bronze astragal ring */}
      <mesh position={[0, 7.88, 0]}>
        <cylinderGeometry args={[0.43, 0.4, 0.1, 24]} />
        <meshStandardMaterial color="#b08d57" roughness={0.28} metalness={0.84} />
      </mesh>

      {/* Capital echinus & abacus */}
      <mesh position={[0, 8.08, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.42, 0.32, 24]} />
        <meshStandardMaterial color="#1f222a" roughness={0.52} metalness={0.15} />
      </mesh>
      <mesh position={[0, 8.32, 0]} castShadow>
        <boxGeometry args={[1.28, 0.18, 1.28]} />
        <meshStandardMaterial color="#17191f" roughness={0.58} metalness={0.14} />
      </mesh>
    </group>
  );
}

function LightShafts() {
  const shaftMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color("#d9b478") },
        uIntensity: { value: 0.11 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uIntensity;
        varying vec2 vUv;
        void main() {
          float verticalFade = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
          float edgeFade = sin(vUv.x * 3.14159265);
          float alpha = verticalFade * pow(edgeFade, 1.8) * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
  }, []);

  const shaftPositions: Array<{
    pos: [number, number, number];
    rot: [number, number, number];
    scale: [number, number, number];
  }> = [
    { pos: [1.8, 4.4, 2.0], rot: [0.08, 0.25, -0.52], scale: [3.2, 11.5, 1] },
    { pos: [1.6, 4.5, -4.0], rot: [0.08, 0.25, -0.52], scale: [3.0, 11.5, 1] },
    { pos: [1.5, 4.5, -10.5], rot: [0.08, 0.25, -0.52], scale: [3.4, 11.5, 1] },
    { pos: [1.4, 4.5, -17.0], rot: [0.08, 0.25, -0.52], scale: [3.0, 11.5, 1] },
  ];

  return (
    <group>
      {shaftPositions.map((s, idx) => (
        <mesh
          key={idx}
          position={s.pos}
          rotation={s.rot}
          scale={s.scale}
          material={shaftMaterial}
        >
          <planeGeometry args={[1, 1]} />
        </mesh>
      ))}
    </group>
  );
}

function DustMotes({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, seeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 24634.6345;
      const r3 = Math.sin(i * 37.719) * 19532.1234;
      const fx = r1 - Math.floor(r1);
      const fy = r2 - Math.floor(r2);
      const fz = r3 - Math.floor(r3);

      pos[i * 3] = (fx - 0.5) * 9.5;
      pos[i * 3 + 1] = 0.6 + fy * 7.2;
      pos[i * 3 + 2] = 6.5 - fz * 32.0;
      s[i] = fx * Math.PI * 2;
    }
    return { positions: pos, seeds: s };
  }, [count]);

  const dustMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#e3c58e") },
      },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.35 + aSeed) * 0.18;
          p.x += cos(uTime * 0.22 + aSeed * 1.3) * 0.12;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = clamp(24.0 / -mvPosition.z, 1.5, 4.5);
          vAlpha = 0.22 + 0.18 * sin(uTime * 0.7 + aSeed);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(uColor, soft * vAlpha);
        }
      `,
    });
  }, []);

  useFrame((state) => {
    if (!reducedMotion && pointsRef.current) {
      const mat = pointsRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <points ref={pointsRef} material={dustMaterial}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
    </points>
  );
}

function ArchitecturalHall({
  marbleTexture,
}: {
  marbleTexture: THREE.CanvasTexture | null;
}) {
  return (
    <group>
      {/* Black marble floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]} receiveShadow>
        <planeGeometry args={[28, 48]} />
        <meshStandardMaterial
          map={marbleTexture}
          color="#13151b"
          roughness={0.2}
          metalness={0.26}
        />
      </mesh>

      {/* Subtle bronze floor inlay strips along the nave */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.4, 0.004, -10]}>
        <planeGeometry args={[0.04, 38]} />
        <meshStandardMaterial color="#8a6b3e" roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.4, 0.004, -10]}>
        <planeGeometry args={[0.04, 38]} />
        <meshStandardMaterial color="#8a6b3e" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Colonnade of classical columns & overhead arch ribs */}
      {COLUMN_Z_POSITIONS.map((z) => (
        <group key={z}>
          <ClassicalColumn
            position={[-COLUMN_X_OFFSET, 0, z]}
            marbleTexture={marbleTexture}
          />
          <ClassicalColumn
            position={[COLUMN_X_OFFSET, 0, z]}
            marbleTexture={marbleTexture}
          />
          {/* Overhead stone entablature rib */}
          <mesh position={[0, 8.65, z]} castShadow>
            <boxGeometry args={[11.2, 0.52, 0.9]} />
            <meshStandardMaterial color="#14161b" roughness={0.65} metalness={0.1} />
          </mesh>
          {/* Classical archway spanning the nave */}
          <mesh position={[0, 8.4, z]} rotation={[0, 0, 0]}>
            <torusGeometry args={[4.6, 0.2, 12, 32, Math.PI]} />
            <meshStandardMaterial color="#181b22" roughness={0.58} metalness={0.15} />
          </mesh>
        </group>
      ))}

      {/* Side architectural walls */}
      <mesh position={[-7.5, 4.5, -10]} receiveShadow>
        <boxGeometry args={[0.6, 10, 44]} />
        <meshStandardMaterial color="#0e1014" roughness={0.78} metalness={0.08} />
      </mesh>
      <mesh position={[7.5, 4.5, -10]} receiveShadow>
        <boxGeometry args={[0.6, 10, 44]} />
        <meshStandardMaterial color="#0e1014" roughness={0.78} metalness={0.08} />
      </mesh>

      {/* Elevated Advocacy Dais / Plinth in the inner chamber */}
      <group position={[0, 0, -15.5]}>
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[5.4, 0.24, 3.8]} />
          <meshStandardMaterial color="#15181e" roughness={0.42} metalness={0.22} />
        </mesh>
        <mesh position={[0, 0.28, 0]} receiveShadow>
          <boxGeometry args={[4.4, 0.12, 3.0]} />
          <meshStandardMaterial color="#1b1e26" roughness={0.36} metalness={0.24} />
        </mesh>
        <mesh position={[0, 0.345, 1.48]}>
          <boxGeometry args={[4.42, 0.02, 0.04]} />
          <meshStandardMaterial color="#c5a46d" roughness={0.28} metalness={0.85} />
        </mesh>
      </group>

      {/* Distant Apse / Monumental Arch Backdrop */}
      <group position={[0, 0, -29.5]}>
        <mesh position={[0, 4.5, 0]}>
          <boxGeometry args={[16, 10, 0.8]} />
          <meshStandardMaterial color="#0c0e12" roughness={0.75} metalness={0.1} />
        </mesh>
        {/* Warm backlit architectural window slit */}
        <mesh position={[0, 4.8, 0.42]}>
          <planeGeometry args={[2.6, 5.8]} />
          <meshBasicMaterial color="#c59c5b" transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

export function ChambersScene({
  scrollProgressRef,
  reducedMotion,
  isMobile,
}: ChambersSceneProps) {
  const { camera, pointer } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const daisLightRef = useRef<THREE.PointLight>(null);
  const apseLightRef = useRef<THREE.PointLight>(null);

  const marbleTexture = useMemo(() => createMarbleTexture(), []);

  const cameraCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 2.15, 9.2),    // Hero: monumental entrance
      new THREE.Vector3(-0.7, 2.0, 4.2),    // About: gliding into colonnade
      new THREE.Vector3(0.85, 2.3, -1.2),   // Education: elevated gallery view
      new THREE.Vector3(-0.6, 1.95, -6.8),  // Experience: archival chamber
      new THREE.Vector3(0.0, 2.05, -11.8),  // Advocacy: facing the dais
      new THREE.Vector3(0.75, 2.25, -17.2), // Research: contemplative inner hall
      new THREE.Vector3(-0.5, 2.1, -21.5),  // Competencies & Certs
      new THREE.Vector3(0.0, 2.35, -24.5),  // Contact: final symmetric composition
    ]);
  }, []);

  const lookAtCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 2.5, -8.0),
      new THREE.Vector3(0.2, 2.2, -10.0),
      new THREE.Vector3(-0.2, 2.3, -13.0),
      new THREE.Vector3(0.1, 2.0, -16.5),
      new THREE.Vector3(0.0, 1.8, -20.0),
      new THREE.Vector3(-0.1, 2.2, -25.0),
      new THREE.Vector3(0.0, 2.4, -28.0),
      new THREE.Vector3(0.0, 3.0, -31.0),
    ]);
  }, []);

  const targetPos = useRef(new THREE.Vector3(0, 2.15, 9.2));
  const targetLook = useRef(new THREE.Vector3(0, 2.5, -8.0));
  const currentLook = useRef(new THREE.Vector3(0, 2.5, -8.0));

  useFrame((state, delta) => {
    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    cameraCurve.getPointAt(t, targetPos.current);
    lookAtCurve.getPointAt(t, targetLook.current);

    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      targetPos.current.x += pointer.x * 0.32 + Math.sin(elapsed * 0.25) * 0.08;
      targetPos.current.y += pointer.y * 0.16 + Math.cos(elapsed * 0.2) * 0.05;
    }

    const damp = reducedMotion ? 1 : 1 - Math.exp(-3.2 * delta);
    camera.position.lerp(targetPos.current, damp);
    currentLook.current.lerp(targetLook.current, damp);
    camera.lookAt(currentLook.current);

    // Evolve lighting naturally along the scroll narrative
    if (dirLightRef.current) {
      dirLightRef.current.intensity = THREE.MathUtils.lerp(2.2, 1.55, t);
    }
    if (daisLightRef.current) {
      // Peak illumination around the Advocacy Dais (t ~ 0.62)
      const daisFocus = Math.exp(-Math.pow((t - 0.62) / 0.18, 2));
      daisLightRef.current.intensity = 1.4 + daisFocus * 2.1;
    }
    if (apseLightRef.current) {
      apseLightRef.current.intensity = 2.0 + t * 1.8;
    }
  });

  return (
    <>
      <color attach="background" args={["#0b0d11"]} />
      <fog attach="fog" args={["#0b0d11", 8, 36]} />

      <ambientLight intensity={0.22} color="#d6cfc2" />
      <directionalLight
        ref={dirLightRef}
        position={[7, 11, 5]}
        intensity={2.2}
        color="#e7c387"
        castShadow={!isMobile}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={35}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight
        ref={daisLightRef}
        position={[0, 4.2, -15.5]}
        intensity={1.6}
        distance={14}
        color="#c5a46d"
      />
      <pointLight
        ref={apseLightRef}
        position={[0, 4.5, -27]}
        intensity={2.2}
        distance={18}
        color="#dfb572"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#e5c185"
          position={[8, 6, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[18, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.45}
          color="#5c6b80"
          position={[-8, 5, -5]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[18, 4, 1]}
        />
      </Environment>

      <ArchitecturalHall marbleTexture={marbleTexture} />
      <LightShafts />
      <DustMotes count={isMobile ? 75 : 150} reducedMotion={reducedMotion} />

      {!isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.78} mipmapBlur intensity={0.32} />
          <Vignette eskil={false} offset={0.22} darkness={0.62} />
        </EffectComposer>
      )}
    </>
  );
}
