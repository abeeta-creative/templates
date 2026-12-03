"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { GojjoTextureBundle } from "./pbrTextures";

interface GojjoModelProps {
  textures: GojjoTextureBundle;
  doorProgressRef: React.MutableRefObject<number>;
  isDoorHovered: boolean;
  onDoorHover: (hovered: boolean) => void;
  onDoorClick: () => void;
  interactive: boolean;
  reducedMotion: boolean;
  lowPower: boolean;
}

// Custom soft radial bokeh shader for floating dust motes
const DUST_VERTEX = `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + aPhase) * 0.18;
    pos.x += cos(uTime * 0.3 + aPhase * 1.3) * 0.12;
    pos.z += sin(uTime * 0.35 + aPhase * 0.7) * 0.12;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * uPixelRatio * (34.0 / -mvPosition.z);
    vAlpha = 0.25 + 0.35 * (0.5 + 0.5 * sin(uTime * 1.1 + aPhase * 2.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const DUST_FRAGMENT = `
  varying float vAlpha;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(0.95, 0.78, 0.50, soft * vAlpha);
  }
`;

/**
 * Generates an organic multi-tiered conical thatch geometry with subtle wavy eaves
 * so the roof silhouettes read as real bundled straw rather than a sharp geometric cone.
 */
function buildThatchTierGeometry(
  topRadius: number,
  bottomRadius: number,
  height: number,
  radialSegments: number,
  seedOffset: number
): THREE.CylinderGeometry {
  const geo = new THREE.CylinderGeometry(
    topRadius,
    bottomRadius,
    height,
    radialSegments,
    4,
    true
  );
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.05) {
      const angle = Math.atan2(z, x);
      const t = (height * 0.5 - y) / height; // 0 at top, 1 at bottom eave
      const wave =
        Math.sin(angle * 18 + seedOffset) * 0.028 * t +
        Math.cos(angle * 31 - seedOffset * 1.7) * 0.016 * t;
      const eaveDroop = Math.sin(angle * 23 + seedOffset) * 0.025 * Math.pow(t, 2);
      const scale = (r + wave) / r;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
      pos.setY(i, y - eaveDroop);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export const GojjoModel: React.FC<GojjoModelProps> = ({
  textures,
  doorProgressRef,
  isDoorHovered,
  onDoorHover,
  onDoorClick,
  interactive,
  reducedMotion,
  lowPower,
}) => {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const interiorLightRef = useRef<THREE.PointLight>(null);
  const thresholdSpotRef = useRef<THREE.PointLight>(null);
  const foliageLeftRef = useRef<THREE.Group>(null);
  const foliageRightRef = useRef<THREE.Group>(null);

  // Materials constructed from our deterministic PBR texture sets
  const materials = useMemo(() => {
    const juniper = new THREE.MeshStandardMaterial({
      map: textures.juniperWood.map,
      normalMap: textures.juniperWood.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: textures.juniperWood.roughnessMap,
      roughness: 0.72,
      metalness: 0.04,
    });

    const doorWood = new THREE.MeshStandardMaterial({
      map: textures.doorWood.map,
      normalMap: textures.doorWood.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: textures.doorWood.roughnessMap,
      roughness: 0.62,
      metalness: 0.05,
    });

    const thatch = new THREE.MeshStandardMaterial({
      map: textures.thatchRoof.map,
      normalMap: textures.thatchRoof.normalMap,
      normalScale: new THREE.Vector2(1.35, 1.35),
      roughnessMap: textures.thatchRoof.roughnessMap,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });

    const bamboo = new THREE.MeshStandardMaterial({
      map: textures.bambooWeave.map,
      normalMap: textures.bambooWeave.normalMap,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughnessMap: textures.bambooWeave.roughnessMap,
      roughness: 0.78,
      metalness: 0.02,
      side: THREE.BackSide,
    });

    const basalt = new THREE.MeshStandardMaterial({
      map: textures.basaltStone.map,
      normalMap: textures.basaltStone.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: textures.basaltStone.roughnessMap,
      roughness: 0.88,
      metalness: 0.04,
    });

    const plaster = new THREE.MeshStandardMaterial({
      map: textures.earthenPlaster.map,
      normalMap: textures.earthenPlaster.normalMap,
      normalScale: new THREE.Vector2(0.6, 0.6),
      roughnessMap: textures.earthenPlaster.roughnessMap,
      roughness: 0.9,
      metalness: 0.0,
      side: THREE.BackSide,
    });

    const shemma = new THREE.MeshStandardMaterial({
      map: textures.shemmaRunner.map,
      normalMap: textures.shemmaRunner.normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: textures.shemmaRunner.roughnessMap,
      roughness: 0.92,
      metalness: 0.0,
    });

    const bronze = new THREE.MeshStandardMaterial({
      map: textures.antiqueBronze.map,
      normalMap: textures.antiqueBronze.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughnessMap: textures.antiqueBronze.roughnessMap,
      roughness: 0.32,
      metalness: 0.88,
      emissive: new THREE.Color("#3a2810"),
      emissiveIntensity: 0.08,
    });

    const clerestoryGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f4cfa0"),
      emissive: new THREE.Color("#e6a253"),
      emissiveIntensity: 0.82,
      roughness: 0.45,
      transmission: 0.25,
      transparent: true,
      opacity: 0.92,
    });

    const lanternGlow = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ffe5ba"),
      emissive: new THREE.Color("#ffae52"),
      emissiveIntensity: 2.1,
      roughness: 0.3,
    });

    const foliage = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#3b4a36"),
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    const terracotta = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#7f4b32"),
      roughness: 0.84,
      metalness: 0.02,
    });

    const monogramLeft = new THREE.MeshStandardMaterial({
      map: textures.monogramLeft,
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.28,
      metalness: 0.85,
      emissive: new THREE.Color("#523a18"),
      emissiveIntensity: 0.18,
    });

    const monogramRight = new THREE.MeshStandardMaterial({
      map: textures.monogramRight,
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.28,
      metalness: 0.85,
      emissive: new THREE.Color("#523a18"),
      emissiveIntensity: 0.18,
    });

    return {
      juniper,
      doorWood,
      thatch,
      bamboo,
      basalt,
      plaster,
      shemma,
      bronze,
      clerestoryGlass,
      lanternGlow,
      foliage,
      terracotta,
      monogramLeft,
      monogramRight,
    };
  }, [textures]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  // Multi-tiered thatched conical roof layers (5 overlapping layers)
  const thatchTiers = useMemo(() => {
    const segs = lowPower ? 40 : 64;
    return [
      { geo: buildThatchTierGeometry(3.85, 5.22, 1.08, segs, 0.3), y: 3.92 },
      { geo: buildThatchTierGeometry(2.85, 4.18, 1.05, segs, 1.7), y: 4.7 },
      { geo: buildThatchTierGeometry(1.9, 3.12, 1.02, segs, 3.1), y: 5.45 },
      { geo: buildThatchTierGeometry(0.95, 2.12, 0.96, segs, 4.5), y: 6.16 },
      { geo: buildThatchTierGeometry(0.06, 1.12, 0.88, segs, 5.9), y: 6.82 },
    ];
  }, [lowPower]);

  useEffect(() => {
    return () => {
      thatchTiers.forEach((t) => t.geo.dispose());
    };
  }, [thatchTiers]);

  // Vertical exterior juniper planks arranged around the circular pavilion, leaving doorway arc open
  const wallPlanks = useMemo(() => {
    const items: Array<{ x: number; z: number; rotY: number; key: string }> = [];
    const total = 44;
    const radius = 4.46;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      // Leave front doorway opening clear (x in [-1.22, 1.22] and z > 0)
      if (z > 3.2 && Math.abs(x) < 1.22) continue;
      items.push({ x, z, rotY: angle, key: `plank-${i}` });
    }
    return items;
  }, []);

  // Clerestory vertical mullions & interior timber pilasters
  const mullions = useMemo(() => {
    const items: Array<{ x: number; z: number; rotY: number; key: string }> = [];
    const total = 24;
    const radius = 4.42;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      if (z > 3.5 && Math.abs(x) < 1.22) continue;
      items.push({ x, z, rotY: angle, key: `mullion-${i}` });
    }
    return items;
  }, []);

  // Radial roof rafters visible from inside & under the eaves
  const rafters = useMemo(() => {
    const items: Array<{ rotY: number; key: string }> = [];
    const count = 20;
    for (let i = 0; i < count; i++) {
      items.push({ rotY: (i / count) * Math.PI * 2, key: `rafter-${i}` });
    }
    return items;
  }, []);

  // Meskel geometric lattice transom bars (carved Ethiopian cross-diamond screen above doors)
  const latticePieces = useMemo(() => {
    const pieces: Array<{
      x: number;
      y: number;
      w: number;
      h: number;
      rotZ: number;
      key: string;
    }> = [];
    const cols = 6;
    const totalW = 2.08;
    const cellW = totalW / cols;
    const cellH = 0.44;
    const startX = -totalW / 2;
    const diagLen = Math.hypot(cellW, cellH);
    const diagAngle = Math.atan2(cellH, cellW);

    for (let c = 0; c < cols; c++) {
      const cx = startX + cellW * (c + 0.5);
      // Diamond diagonals
      pieces.push({
        x: cx,
        y: 0,
        w: diagLen,
        h: 0.032,
        rotZ: diagAngle,
        key: `diag-a-${c}`,
      });
      pieces.push({
        x: cx,
        y: 0,
        w: diagLen,
        h: 0.032,
        rotZ: -diagAngle,
        key: `diag-b-${c}`,
      });
      // Vertical Meskel cross bar
      pieces.push({
        x: cx,
        y: 0,
        w: 0.03,
        h: cellH,
        rotZ: 0,
        key: `vert-${c}`,
      });
      // Boundary vertical divider
      if (c > 0) {
        pieces.push({
          x: startX + cellW * c,
          y: 0,
          w: 0.034,
          h: cellH,
          rotZ: 0,
          key: `div-${c}`,
        });
      }
    }
    // Horizontal center bar completing the Meskel cross inside each diamond
    pieces.push({
      x: 0,
      y: 0,
      w: totalW,
      h: 0.03,
      rotZ: 0,
      key: "horiz-center",
    });
    return pieces;
  }, []);

  // Floating dust motes shader uniforms & geometry
  const dustShader = useMemo(() => {
    const count = lowPower ? 45 : 95;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread around portico & interior threshold
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      positions[i * 3] = (rx - 0.5) * 8.2;
      positions[i * 3 + 1] = 0.5 + ry * 3.8;
      positions[i * 3 + 2] = -2.2 + rz * 10.5;
      scales[i] = 0.65 + (i % 5) * 0.25;
      phases[i] = i * 0.73;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: {
          value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
        },
      },
      vertexShader: DUST_VERTEX,
      fragmentShader: DUST_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geo, mat };
  }, [lowPower]);

  useEffect(() => {
    return () => {
      dustShader.geo.dispose();
      dustShader.mat.dispose();
    };
  }, [dustShader]);

  // Animate doors, subtle hover warmth, foliage breeze, and dust motes
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const progress = doorProgressRef.current;

    if (leftDoorRef.current && rightDoorRef.current) {
      // Smooth inward swing (negative Y for left hinge, positive Y for right hinge)
      const angle = progress * 1.48;
      leftDoorRef.current.rotation.y = -angle;
      rightDoorRef.current.rotation.y = angle;
    }

    // Subtle warm bronze highlight on hover when interactive
    const targetEmissive = isDoorHovered && interactive ? 0.34 : 0.14;
    materials.monogramLeft.emissiveIntensity = THREE.MathUtils.lerp(
      materials.monogramLeft.emissiveIntensity,
      targetEmissive,
      Math.min(1, delta * 8)
    );
    materials.monogramRight.emissiveIntensity =
      materials.monogramLeft.emissiveIntensity;

    // Interior golden hearth light swells softly as the doors swing open
    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = 16 + progress * 14 + Math.sin(t * 2.1) * 0.6;
    }
    if (thresholdSpotRef.current) {
      thresholdSpotRef.current.intensity = 2.2 + progress * 10.5;
    }

    if (!reducedMotion) {
      dustShader.mat.uniforms.uTime.value = t;
      if (foliageLeftRef.current) {
        foliageLeftRef.current.rotation.z = Math.sin(t * 0.7) * 0.025;
      }
      if (foliageRightRef.current) {
        foliageRightRef.current.rotation.z = Math.cos(t * 0.65) * 0.025;
      }
    }
  });

  // Helper to render a bronze architectural lantern
  const renderLantern = (x: number, y: number, z: number, key: string) => (
    <group position={[x, y, z]} key={key}>
      <mesh material={materials.bronze} castShadow>
        <boxGeometry args={[0.16, 0.24, 0.16]} />
      </mesh>
      <mesh material={materials.lanternGlow} position={[0, 0, 0.02]}>
        <boxGeometry args={[0.11, 0.16, 0.14]} />
      </mesh>
      <mesh material={materials.bronze} position={[0, 0.14, 0]}>
        <coneGeometry args={[0.12, 0.07, 4]} />
      </mesh>
    </group>
  );

  // Helper to render a sculpted eucalyptus/olive branch accent cluster
  const renderFoliageCluster = (
    refObj: React.RefObject<THREE.Group | null>,
    x: number,
    y: number,
    z: number,
    mirror: number
  ) => (
    <group ref={refObj} position={[x, y, z]} scale={[mirror, 1, 1]}>
      {/* Stone planter pot */}
      <mesh material={materials.basalt} position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.22, 0.44, 16]} />
      </mesh>
      {/* Organic olive-eucalyptus stems & leaf clusters */}
      {[
        { pos: [0, 0.72, 0] as [number, number, number], rot: [0.1, 0.2, 0.18] as [number, number, number], s: 1.0 },
        { pos: [-0.18, 0.92, 0.08] as [number, number, number], rot: [0.22, 0.6, 0.45] as [number, number, number], s: 0.85 },
        { pos: [0.16, 0.98, -0.06] as [number, number, number], rot: [-0.15, -0.4, -0.35] as [number, number, number], s: 0.9 },
        { pos: [-0.05, 1.18, 0.04] as [number, number, number], rot: [0.05, 1.1, 0.15] as [number, number, number], s: 0.78 },
      ].map((b, idx) => (
        <group key={idx} position={b.pos} rotation={b.rot} scale={b.s}>
          <mesh material={materials.juniper} position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.015, 0.025, 0.48, 6]} />
          </mesh>
          <mesh material={materials.foliage} position={[0, 0.12, 0]} castShadow>
            <dodecahedronGeometry args={[0.24, 1]} />
          </mesh>
          <mesh material={materials.foliage} position={[0.14, 0.02, 0.08]} castShadow>
            <dodecahedronGeometry args={[0.16, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  );

  return (
    <group>
      {/* Twilight highland ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]} receiveShadow>
        <circleGeometry args={[52, 64]} />
        <meshStandardMaterial color="#18130e" roughness={0.95} metalness={0.0} />
      </mesh>

      {/* Circular basalt stone terrace plinth */}
      <mesh position={[0, 0.12, 0]} receiveShadow castShadow material={materials.basalt}>
        <cylinderGeometry args={[4.95, 5.15, 0.24, 64]} />
      </mesh>

      {/* Basalt courtyard walkway & two entrance steps */}
      <mesh position={[0, 0.06, 5.55]} receiveShadow castShadow material={materials.basalt}>
        <boxGeometry args={[3.2, 0.12, 1.85]} />
      </mesh>
      <mesh position={[0, 0.16, 4.95]} receiveShadow castShadow material={materials.basalt}>
        <boxGeometry args={[2.75, 0.16, 1.1]} />
      </mesh>
      {/* Side stone step curbs */}
      <mesh position={[-1.48, 0.19, 5.45]} receiveShadow castShadow material={materials.basalt}>
        <boxGeometry args={[0.26, 0.34, 1.9]} />
      </mesh>
      <mesh position={[1.48, 0.19, 5.45]} receiveShadow castShadow material={materials.basalt}>
        <boxGeometry args={[0.26, 0.34, 1.9]} />
      </mesh>

      {/* Two front path bollards with warm amber top glow (matching reference video) */}
      {[-1.48, 1.48].map((bx, i) => (
        <group position={[bx, 0.36, 6.22]} key={`bollard-${i}`}>
          <mesh material={materials.juniper} position={[0, 0.18, 0]} castShadow>
            <boxGeometry args={[0.14, 0.36, 0.14]} />
          </mesh>
          <mesh material={materials.bronze} position={[0, 0.38, 0]}>
            <boxGeometry args={[0.16, 0.04, 0.16]} />
          </mesh>
          <mesh material={materials.lanternGlow} position={[0, 0.43, 0]}>
            <boxGeometry args={[0.1, 0.07, 0.1]} />
          </mesh>
          <mesh material={materials.bronze} position={[0, 0.48, 0]}>
            <coneGeometry args={[0.11, 0.06, 4]} />
          </mesh>
        </group>
      ))}

      {/* Bronze doorway threshold plate */}
      <mesh position={[0, 0.246, 4.44]} receiveShadow material={materials.bronze}>
        <boxGeometry args={[2.22, 0.02, 0.28]} />
      </mesh>

      {/* Interior hardwood floor */}
      <mesh position={[0, 0.242, 0]} receiveShadow material={materials.juniper}>
        <cylinderGeometry args={[4.38, 4.38, 0.02, 48]} />
      </mesh>

      {/* Handwoven Ethiopian Shemma aisle runner inside the Gojjo */}
      <mesh position={[0, 0.256, 0.9]} receiveShadow material={materials.shemma}>
        <boxGeometry args={[1.56, 0.014, 6.6]} />
      </mesh>

      {/* Interior curved earthen chika plaster wall (with doorway opening) */}
      <mesh position={[0, 1.62, 0]} material={materials.plaster}>
        <cylinderGeometry
          args={[4.28, 4.28, 2.75, 48, 1, true, 0.26, Math.PI * 2 - 0.52]}
        />
      </mesh>

      {/* Exterior vertical juniper timber planks around the circular wall */}
      {wallPlanks.map((p) => (
        <mesh
          key={p.key}
          position={[p.x, 1.62, p.z]}
          rotation={[0, p.rotY, 0]}
          material={materials.juniper}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.58, 2.76, 0.16]} />
        </mesh>
      ))}

      {/* Upper horizontal timber ring beam & lower plinth trim */}
      <mesh position={[0, 2.98, 0]} material={materials.juniper} castShadow>
        <cylinderGeometry
          args={[4.56, 4.56, 0.18, 48, 1, true, 0.26, Math.PI * 2 - 0.52]}
        />
      </mesh>

      {/* Glowing warm clerestory band around the upper wall (matching reference video!) */}
      <mesh position={[0, 3.26, 0]} material={materials.clerestoryGlass}>
        <cylinderGeometry
          args={[4.4, 4.4, 0.5, 48, 1, true, 0.26, Math.PI * 2 - 0.52]}
        />
      </mesh>

      {/* Clerestory timber mullions */}
      {mullions.map((m) => (
        <mesh
          key={m.key}
          position={[m.x, 3.26, m.z]}
          rotation={[0, m.rotY, 0]}
          material={materials.juniper}
        >
          <boxGeometry args={[0.1, 0.52, 0.14]} />
        </mesh>
      ))}

      {/* Upper eaves ring plate */}
      <mesh position={[0, 3.55, 0]} material={materials.juniper}>
        <cylinderGeometry args={[4.6, 4.6, 0.14, 48]} />
      </mesh>

      {/* Interior woven bamboo conical ceiling & exposed radial timber rafters */}
      <mesh position={[0, 5.15, 0]} material={materials.bamboo}>
        <coneGeometry args={[4.45, 3.3, 40, 1, true]} />
      </mesh>
      {rafters.map((r) => (
        <group key={r.key} rotation={[0, r.rotY, 0]}>
          <mesh
            position={[0, 5.05, 2.25]}
            rotation={[Math.atan2(3.3, 4.45), 0, 0]}
            material={materials.juniper}
          >
            <boxGeometry args={[0.09, 0.11, 5.4]} />
          </mesh>
        </group>
      ))}

      {/* Multi-tiered organic thatched conical roof */}
      {thatchTiers.map((tier, idx) => (
        <mesh
          key={`thatch-${idx}`}
          geometry={tier.geo}
          material={materials.thatch}
          position={[0, tier.y, 0]}
          castShadow
          receiveShadow
        />
      ))}

      {/* Carved wooden & bronze Ethiopian apex finial (gulilat) */}
      <group position={[0, 7.26, 0]}>
        <mesh material={materials.juniper} position={[0, 0.1, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.28, 0.34, 16]} />
        </mesh>
        <mesh material={materials.bronze} position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.1, 0.42, 16]} />
        </mesh>
        <mesh material={materials.bronze} position={[0, 0.7, 0]}>
          <octahedronGeometry args={[0.11, 0]} />
        </mesh>
      </group>

      {/* ENTRANCE PORTICO & GABLE CANOPY (matching reference video) */}
      <group position={[0, 0, 0]}>
        {/* Left & Right structural door jambs */}
        <mesh position={[-1.16, 1.92, 4.46]} material={materials.juniper} castShadow receiveShadow>
          <boxGeometry args={[0.22, 3.36, 0.28]} />
        </mesh>
        <mesh position={[1.16, 1.92, 4.46]} material={materials.juniper} castShadow receiveShadow>
          <boxGeometry args={[0.22, 3.36, 0.28]} />
        </mesh>
        {/* Inner door frame trim */}
        <mesh position={[0, 2.98, 4.46]} material={materials.juniper} castShadow>
          <boxGeometry args={[2.54, 0.16, 0.3]} />
        </mesh>
        <mesh position={[0, 3.55, 4.46]} material={materials.juniper} castShadow>
          <boxGeometry args={[2.6, 0.16, 0.32]} />
        </mesh>

        {/* Carved Ethiopian Meskel Lattice Transom Screen above the doors */}
        <group position={[0, 3.26, 4.45]}>
          {/* Warm backlit frosted backing */}
          <mesh position={[0, 0, -0.04]} material={materials.clerestoryGlass}>
            <planeGeometry args={[2.1, 0.44]} />
          </mesh>
          {/* Extruded 3D geometric lattice */}
          {latticePieces.map((lp) => (
            <mesh
              key={lp.key}
              position={[lp.x, lp.y, 0.02]}
              rotation={[0, 0, lp.rotZ]}
              material={materials.juniper}
              castShadow
            >
              <boxGeometry args={[lp.w, lp.h, 0.045]} />
            </mesh>
          ))}
        </group>

        {/* Projecting Portico Posts with basalt plinths & bronze collars */}
        {[-1.34, 1.34].map((px, i) => (
          <group key={`portico-post-${i}`} position={[px, 0, 5.22]}>
            <mesh position={[0, 0.22, 0]} material={materials.basalt} castShadow receiveShadow>
              <cylinderGeometry args={[0.14, 0.16, 0.28, 16]} />
            </mesh>
            <mesh position={[0, 0.37, 0]} material={materials.bronze}>
              <cylinderGeometry args={[0.115, 0.125, 0.06, 16]} />
            </mesh>
            <mesh position={[0, 1.95, 0]} material={materials.juniper} castShadow receiveShadow>
              <boxGeometry args={[0.16, 3.16, 0.16]} />
            </mesh>
          </group>
        ))}

        {/* Pitched Portico Gable Canopy */}
        <group position={[0, 3.68, 4.86]}>
          {/* Left roof slope */}
          <mesh
            position={[-0.76, 0.24, 0]}
            rotation={[0, 0, 0.32]}
            material={materials.thatch}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1.65, 0.12, 1.32]} />
          </mesh>
          {/* Right roof slope */}
          <mesh
            position={[0.76, 0.24, 0]}
            rotation={[0, 0, -0.32]}
            material={materials.thatch}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1.65, 0.12, 1.32]} />
          </mesh>
          {/* Timber fascia trim */}
          <mesh
            position={[-0.76, 0.18, 0.62]}
            rotation={[0, 0, 0.32]}
            material={materials.juniper}
            castShadow
          >
            <boxGeometry args={[1.68, 0.1, 0.1]} />
          </mesh>
          <mesh
            position={[0.76, 0.18, 0.62]}
            rotation={[0, 0, -0.32]}
            material={materials.juniper}
            castShadow
          >
            <boxGeometry args={[1.68, 0.1, 0.1]} />
          </mesh>
          {/* Gable tie beam */}
          <mesh position={[0, -0.08, 0.36]} material={materials.juniper} castShadow>
            <boxGeometry args={[2.95, 0.14, 0.14]} />
          </mesh>
        </group>

        {/* Four warm bronze architectural lanterns flanking the doors & portico */}
        {renderLantern(-1.34, 1.65, 5.32, "lantern-fl")}
        {renderLantern(1.34, 1.65, 5.32, "lantern-fr")}
        {renderLantern(-1.34, 3.18, 5.32, "lantern-ul")}
        {renderLantern(1.34, 3.18, 5.32, "lantern-ur")}
      </group>

      {/* INTERACTIVE DOUBLE DOORS WITH BRONZE TRIM, HANDLES & SPLIT MONOGRAM */}
      <group
        onPointerOver={(e) => {
          if (!interactive) return;
          e.stopPropagation();
          onDoorHover(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onDoorHover(false);
        }}
        onClick={(e) => {
          if (!interactive) return;
          e.stopPropagation();
          onDoorClick();
        }}
      >
        {/* LEFT DOOR LEAF (hinged at x = -1.04) */}
        <group ref={leftDoorRef} position={[-1.04, 1.58, 4.44]}>
          {/* Main fluted hardwood panel */}
          <mesh position={[0.52, 0, 0]} material={materials.doorWood} castShadow receiveShadow>
            <boxGeometry args={[1.03, 2.66, 0.085]} />
          </mesh>
          {/* Recessed antique bronze inlay frame */}
          <mesh position={[0.52, 0, 0.044]} material={materials.bronze}>
            <boxGeometry args={[0.84, 2.38, 0.012]} />
          </mesh>
          <mesh position={[0.52, 0, 0.048]} material={materials.doorWood}>
            <boxGeometry args={[0.8, 2.34, 0.012]} />
          </mesh>
          {/* Vertical sculpted bronze pull handle */}
          <mesh position={[0.88, -0.02, 0.11]} material={materials.bronze} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.72, 14]} />
          </mesh>
          <mesh position={[0.88, 0.25, 0.075]} rotation={[Math.PI / 2, 0, 0]} material={materials.bronze}>
            <cylinderGeometry args={[0.014, 0.014, 0.07, 10]} />
          </mesh>
          <mesh position={[0.88, -0.29, 0.075]} rotation={[Math.PI / 2, 0, 0]} material={materials.bronze}>
            <cylinderGeometry args={[0.014, 0.014, 0.07, 10]} />
          </mesh>
          {/* Split Oval Bronze Monogram Crest (Left half: "D") */}
          <mesh position={[0.68, 0.05, 0.058]} material={materials.monogramLeft}>
            <planeGeometry args={[0.7, 1.05]} />
          </mesh>
        </group>

        {/* RIGHT DOOR LEAF (hinged at x = +1.04) */}
        <group ref={rightDoorRef} position={[1.04, 1.58, 4.44]}>
          {/* Main fluted hardwood panel */}
          <mesh position={[-0.52, 0, 0]} material={materials.doorWood} castShadow receiveShadow>
            <boxGeometry args={[1.03, 2.66, 0.085]} />
          </mesh>
          {/* Recessed antique bronze inlay frame */}
          <mesh position={[-0.52, 0, 0.044]} material={materials.bronze}>
            <boxGeometry args={[0.84, 2.38, 0.012]} />
          </mesh>
          <mesh position={[-0.52, 0, 0.048]} material={materials.doorWood}>
            <boxGeometry args={[0.8, 2.34, 0.012]} />
          </mesh>
          {/* Vertical sculpted bronze pull handle */}
          <mesh position={[-0.88, -0.02, 0.11]} material={materials.bronze} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.72, 14]} />
          </mesh>
          <mesh position={[-0.88, 0.25, 0.075]} rotation={[Math.PI / 2, 0, 0]} material={materials.bronze}>
            <cylinderGeometry args={[0.014, 0.014, 0.07, 10]} />
          </mesh>
          <mesh position={[-0.88, -0.29, 0.075]} rotation={[Math.PI / 2, 0, 0]} material={materials.bronze}>
            <cylinderGeometry args={[0.014, 0.014, 0.07, 10]} />
          </mesh>
          {/* Split Oval Bronze Monogram Crest (Right half: "L") */}
          <mesh position={[-0.68, 0.05, 0.058]} material={materials.monogramRight}>
            <planeGeometry args={[0.7, 1.05]} />
          </mesh>
        </group>
      </group>

      {/* INTERIOR SANCTUARY DETAILS (revealed warmly when doors open) */}
      <group>
        {/* Suspended woven-brass central Gojjo chandelier */}
        <group position={[0, 3.65, 0.2]}>
          <mesh material={materials.bronze} position={[0, 1.4, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 2.8, 8]} />
          </mesh>
          <mesh material={materials.bronze} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.58, 0.72, 0.34, 24, 1, true]} />
          </mesh>
          <mesh material={materials.lanternGlow} position={[0, -0.04, 0]}>
            <sphereGeometry args={[0.24, 16, 16]} />
          </mesh>
        </group>

        {/* Terracotta floor urns & interior warm sconces flanking the inner threshold */}
        {[-1.55, 1.55].map((ux, idx) => (
          <group key={`urn-${idx}`} position={[ux, 0.25, 2.75]}>
            <mesh material={materials.terracotta} position={[0, 0.26, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.14, 0.52, 16]} />
            </mesh>
            <mesh material={materials.foliage} position={[0, 0.65, 0]}>
              <dodecahedronGeometry args={[0.28, 1]} />
            </mesh>
          </group>
        ))}

        {/* Interior carved timber altar / welcome table at focal end */}
        <group position={[0, 0.25, -2.1]}>
          <mesh material={materials.juniper} position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.65, 0.08, 0.72]} />
          </mesh>
          {[-0.7, 0.7].map((lx, i) => (
            <mesh key={i} material={materials.juniper} position={[lx, 0.2, 0]}>
              <boxGeometry args={[0.1, 0.4, 0.56]} />
            </mesh>
          ))}
          {/* Warm brass candle lanterns on the sanctuary table */}
          {[-0.45, 0.45].map((cx, i) => (
            <mesh key={i} material={materials.lanternGlow} position={[cx, 0.58, 0]}>
              <cylinderGeometry args={[0.05, 0.055, 0.2, 12]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Exterior highland olive/eucalyptus planters framing the portico */}
      {renderFoliageCluster(foliageLeftRef, -2.32, 0, 4.9, 1)}
      {renderFoliageCluster(foliageRightRef, 2.32, 0, 4.9, -1)}

      {/* Interior & threshold warm hearth illumination */}
      <pointLight
        ref={interiorLightRef}
        position={[0, 3.2, 0.5]}
        color="#ffbe73"
        intensity={18}
        distance={14}
        decay={1.5}
      />
      <pointLight
        ref={thresholdSpotRef}
        position={[0, 2.1, 3.4]}
        color="#ffcb88"
        intensity={2.5}
        distance={9}
        decay={1.8}
      />

      {/* Subtle warm lantern lights at portico */}
      <pointLight position={[-1.4, 1.7, 5.65]} color="#ffba6b" intensity={2.6} distance={5} decay={2} />
      <pointLight position={[1.4, 1.7, 5.65]} color="#ffba6b" intensity={2.6} distance={5} decay={2} />

      {/* Atmospheric golden dust motes */}
      <points geometry={dustShader.geo} material={dustShader.mat} />
    </group>
  );
};
