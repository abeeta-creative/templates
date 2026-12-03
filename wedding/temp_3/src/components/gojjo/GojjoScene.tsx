"use client";

import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { DoorOpen, Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { GojjoModel } from "./GojjoModel";
import { createGojjoTextures } from "./pbrTextures";

export type EntrancePhase = "establishing" | "ready" | "opening" | "complete";

interface GojjoSceneProps {
  onComplete: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface CameraRigProps {
  phase: EntrancePhase;
  onReachReady: () => void;
  onRevealComplete: () => void;
  doorProgressRef: React.MutableRefObject<number>;
  veilOpacityRef: React.MutableRefObject<number>;
  onVeilChange: (opacity: number) => void;
  reducedMotion: boolean;
}

const CameraRig: React.FC<CameraRigProps> = ({
  phase,
  onReachReady,
  onRevealComplete,
  doorProgressRef,
  veilOpacityRef,
  onVeilChange,
  reducedMotion,
}) => {
  const { camera, size } = useThree();
  const phaseTimeRef = useRef(0);
  const lastPhaseRef = useRef<EntrancePhase>(phase);
  const readyFiredRef = useRef(false);
  const completeFiredRef = useRef(false);
  const lookTargetRef = useRef(new THREE.Vector3(0, 2.1, 2.0));

  useEffect(() => {
    if (lastPhaseRef.current !== phase) {
      phaseTimeRef.current = 0;
      lastPhaseRef.current = phase;
      if (phase === "establishing") {
        readyFiredRef.current = false;
        completeFiredRef.current = false;
        doorProgressRef.current = 0;
        veilOpacityRef.current = 0;
        onVeilChange(0);
      }
    }
  }, [phase, doorProgressRef, veilOpacityRef, onVeilChange]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    phaseTimeRef.current += dt;
    const t = phaseTimeRef.current;

    const aspect = size.width / Math.max(1, size.height);
    const isPortrait = aspect < 0.78;
    const isTablet = aspect >= 0.78 && aspect < 1.15;

    // Responsive camera distances & focal heights so portico + doors + bottom CTA frame cleanly
    const startZ = isPortrait ? 16.4 : isTablet ? 14.6 : 13.4;
    const startY = isPortrait ? 3.05 : 2.85;
    const readyZ = isPortrait ? 9.35 : isTablet ? 8.35 : 7.55;
    const readyY = isPortrait ? 1.88 : 1.98;
    const readyLookY = isPortrait ? 1.72 : 2.05;

    const cam = camera as THREE.PerspectiveCamera;
    const targetFov = isPortrait ? 48 : isTablet ? 43 : 39;
    if (Math.abs(cam.fov - targetFov) > 0.1) {
      cam.fov = THREE.MathUtils.lerp(cam.fov, targetFov, 0.15);
      cam.updateProjectionMatrix();
    }

    if (phase === "establishing") {
      const duration = 3.2;
      const p = Math.min(1, t / duration);
      const e = easeInOutCubic(p);

      cam.position.set(
        Math.sin((1 - e) * 0.45) * 0.6,
        THREE.MathUtils.lerp(startY, readyY, e),
        THREE.MathUtils.lerp(startZ, readyZ, e)
      );
      lookTargetRef.current.set(0, THREE.MathUtils.lerp(2.75, readyLookY, e), 3.6);
      cam.lookAt(lookTargetRef.current);

      if (p >= 1 && !readyFiredRef.current) {
        readyFiredRef.current = true;
        onReachReady();
      }
    } else if (phase === "ready") {
      const elapsed = state.clock.getElapsedTime();
      const swayX = reducedMotion ? 0 : Math.sin(elapsed * 0.42) * 0.045;
      const swayY = reducedMotion ? 0 : Math.cos(elapsed * 0.35) * 0.025;

      cam.position.x = THREE.MathUtils.lerp(cam.position.x, swayX, dt * 3);
      cam.position.y = THREE.MathUtils.lerp(cam.position.y, readyY + swayY, dt * 3);
      cam.position.z = THREE.MathUtils.lerp(cam.position.z, readyZ, dt * 3);
      lookTargetRef.current.set(0, readyLookY, 3.8);
      cam.lookAt(lookTargetRef.current);
    } else if (phase === "opening") {
      const totalDuration = 3.6;
      const p = Math.min(1, t / totalDuration);

      // Door swings inward smoothly during 0.0 -> 0.52 of the opening sequence
      const doorP = Math.min(1, p / 0.52);
      doorProgressRef.current = easeOutQuart(doorP);

      // Camera steps across threshold during 0.20 -> 0.96
      const dollyRaw = Math.max(0, Math.min(1, (p - 0.2) / 0.76));
      const dollyE = easeInOutCubic(dollyRaw);

      cam.position.set(
        THREE.MathUtils.lerp(cam.position.x, 0, dt * 4),
        THREE.MathUtils.lerp(readyY, 1.72, dollyE),
        THREE.MathUtils.lerp(readyZ, 0.85, dollyE)
      );
      lookTargetRef.current.set(
        0,
        THREE.MathUtils.lerp(readyLookY, 1.78, dollyE),
        THREE.MathUtils.lerp(3.8, -2.5, dollyE)
      );
      cam.lookAt(lookTargetRef.current);

      // Warm sanctuary dissolve starts gently once inside threshold (0.74 -> 1.0)
      const veilRaw = Math.max(0, Math.min(1, (p - 0.74) / 0.26));
      const veilE = easeInOutCubic(veilRaw);
      if (Math.abs(veilE - veilOpacityRef.current) > 0.015 || veilRaw === 1) {
        veilOpacityRef.current = veilE;
        onVeilChange(veilE);
      }

      if (p >= 1 && !completeFiredRef.current) {
        completeFiredRef.current = true;
        onRevealComplete();
      }
    }
  });

  return null;
};

interface SceneContentProps {
  phase: EntrancePhase;
  onReachReady: () => void;
  onRevealComplete: () => void;
  onDoorClick: () => void;
  reducedMotion: boolean;
  lowPower: boolean;
  onVeilChange: (opacity: number) => void;
}

const SceneContent: React.FC<SceneContentProps> = ({
  phase,
  onReachReady,
  onRevealComplete,
  onDoorClick,
  reducedMotion,
  lowPower,
  onVeilChange,
}) => {
  const [isDoorHovered, setIsDoorHovered] = useState(false);
  const doorProgressRef = useRef(0);
  const veilOpacityRef = useRef(0);

  const textures = useMemo(() => createGojjoTextures(lowPower), [lowPower]);

  useEffect(() => {
    return () => {
      textures.disposeAll();
    };
  }, [textures]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.cursor =
      isDoorHovered && phase === "ready" ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [isDoorHovered, phase]);

  return (
    <>
      <color attach="background" args={["#120e0a"]} />
      <fog attach="fog" args={["#120e0a", 12, 34]} />

      {/* Custom procedural HDR environment reflections for bronze, oiled juniper, and glass */}
      <Environment resolution={lowPower ? 128 : 256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#ffdca8"
          scale={[10, 4, 1]}
          position={[6, 5, 8]}
          target={[0, 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#6b809e"
          scale={[14, 6, 1]}
          position={[-8, 9, -4]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#ffb966"
          scale={5}
          position={[0, 3, 2]}
        />
      </Environment>

      {/* Atmospheric twilight & warm golden-hour directional key lighting */}
      <ambientLight intensity={0.28} color="#d8c3a5" />
      <hemisphereLight args={["#7c8ea6", "#2a1f16", 0.55]} />
      <directionalLight
        position={[7.5, 11.5, 9.5]}
        intensity={2.45}
        color="#ffe2ba"
        castShadow
        shadow-mapSize-width={lowPower ? 1024 : 2048}
        shadow-mapSize-height={lowPower ? 1024 : 2048}
        shadow-camera-near={1}
        shadow-camera-far={30}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={9}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0004}
      />
      {/* Cool rim fill from highland mist behind the pavilion */}
      <directionalLight
        position={[-6, 6, -8]}
        intensity={0.75}
        color="#8aa0bd"
      />

      <GojjoModel
        textures={textures}
        doorProgressRef={doorProgressRef}
        isDoorHovered={isDoorHovered}
        onDoorHover={setIsDoorHovered}
        onDoorClick={onDoorClick}
        interactive={phase === "ready"}
        reducedMotion={reducedMotion}
        lowPower={lowPower}
      />

      <CameraRig
        phase={phase}
        onReachReady={onReachReady}
        onRevealComplete={onRevealComplete}
        doorProgressRef={doorProgressRef}
        veilOpacityRef={veilOpacityRef}
        onVeilChange={onVeilChange}
        reducedMotion={reducedMotion}
      />
    </>
  );
};

export const GojjoScene: React.FC<GojjoSceneProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<EntrancePhase>("establishing");
  const [veilOpacity, setVeilOpacity] = useState(0);
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const triggeredOpenRef = useRef(false);

  useEffect(() => {
    const supported = canUseWebGL();
    setWebglSupported(supported);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    const smallViewport = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== "undefined" &&
      "hardwareConcurrency" in navigator &&
      (navigator.hardwareConcurrency || 4) <= 4;
    setLowPower(smallViewport || lowCores);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  const handleOpenDoor = useCallback(() => {
    if (triggeredOpenRef.current || phase !== "ready") return;
    triggeredOpenRef.current = true;
    setPhase("opening");
  }, [phase]);

  const handleSkip = useCallback(() => {
    triggeredOpenRef.current = true;
    setPhase("complete");
    onComplete();
  }, [onComplete]);

  const handleReachReady = useCallback(() => {
    setPhase((prev) => (prev === "establishing" ? "ready" : prev));
  }, []);

  const handleRevealComplete = useCallback(() => {
    setPhase("complete");
    onComplete();
  }, [onComplete]);

  // Static photorealistic fallback for devices without WebGL or with reduced motion enabled
  const staticFallback = (
    <div className="relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#15110d] text-[#f5efe6]">
      <img
        src="/images/gallery-gojjo.jpg"
        alt="Ethiopian Gojjo sanctuary pavilion at twilight"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a] via-[#120e0a]/35 to-[#120e0a]/75" />

      <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <span className="font-serif-display text-lg tracking-[0.25em] text-[#f5efe6]">
          {WEDDING_DATA.couple.monogram}
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="border border-[#d1ad77]/45 bg-[#15110d]/60 px-4 py-2 text-xs font-medium tracking-[0.2em] uppercase text-[#f5efe6] backdrop-blur-sm transition hover:border-[#d1ad77] hover:bg-[#1f1913]"
        >
          Skip Opening
        </button>
      </header>

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-6 pb-12 text-center sm:pb-16">
        <p className="font-ethiopic text-lg text-[#d1ad77] sm:text-xl">
          {WEDDING_DATA.couple.amharicBlessing}
        </p>
        <p className="mt-2 text-xs tracking-[0.26em] uppercase text-[#f5efe6]/85">
          {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst} ·{" "}
          {WEDDING_DATA.venue.shortName}
        </p>
        <button
          type="button"
          onClick={handleSkip}
          className="mt-6 inline-flex items-center gap-2.5 border border-[#d1ad77]/50 bg-[#8e5438] px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f5efe6] shadow-lg transition hover:bg-[#a16143]"
        >
          <DoorOpen className="h-4 w-4" />
          Open the Door
        </button>
      </div>
    </div>
  );

  if (webglSupported === false || reducedMotion) {
    return staticFallback;
  }

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden bg-[#120e0a] select-none"
      aria-label="Interactive 3D Ethiopian Gojjo wedding entrance"
    >
      {/* Top persistent entrance header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <span className="font-serif-display text-base tracking-[0.28em] text-[#f5efe6]/95 sm:text-lg">
            {WEDDING_DATA.couple.monogram}
          </span>
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className="pointer-events-auto border border-[#f5efe6]/30 bg-[#15110d]/65 px-4 py-2 text-[11px] font-medium tracking-[0.22em] uppercase text-[#f5efe6] backdrop-blur-md transition hover:border-[#d1ad77] hover:bg-[#1f1913]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d1ad77]"
        >
          Skip Opening
        </button>
      </header>

      {/* Subtle loading state before WebGL support resolves */}
      {webglSupported === null ? (
        <div className="flex h-full w-full items-center justify-center bg-[#120e0a] text-[#d1ad77]">
          <div className="flex flex-col items-center gap-3">
            <Sparkles className="h-5 w-5 animate-pulse" />
            <span className="text-xs tracking-[0.25em] uppercase">
              Preparing Gojjo Sanctuary…
            </span>
          </div>
        </div>
      ) : (
        <SceneErrorBoundary fallback={staticFallback}>
          <Canvas
            shadows
            dpr={lowPower ? [1, 1.35] : [1, 2]}
            camera={{ position: [0.4, 2.9, 13.8], fov: 40, near: 0.1, far: 80 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.06,
            }}
          >
            <SceneContent
              phase={phase}
              onReachReady={handleReachReady}
              onRevealComplete={handleRevealComplete}
              onDoorClick={handleOpenDoor}
              reducedMotion={reducedMotion}
              lowPower={lowPower}
              onVeilChange={setVeilOpacity}
            />
          </Canvas>
        </SceneErrorBoundary>
      )}

      {/* Establishing subtle caption while camera approaches */}
      <AnimatePresence>
        {phase === "establishing" && webglSupported && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none fixed inset-x-0 bottom-10 z-20 flex flex-col items-center px-6 text-center"
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d1ad77]/90">
              {WEDDING_DATA.venue.city}
            </p>
            <p className="mt-1 font-serif-display text-xl italic text-[#f5efe6]/85 sm:text-2xl">
              Approaching the Gojjo Threshold…
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Entrance Invitation Overlay (appears when camera settles at the doors) */}
      <AnimatePresence>
        {phase === "ready" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-[#120e0a]/95 via-[#120e0a]/65 to-transparent px-6 pt-16 pb-9 text-center sm:pb-12"
          >
            <p className="font-ethiopic text-lg tracking-wide text-[#d1ad77] sm:text-xl">
              {WEDDING_DATA.couple.amharicBlessing}
            </p>
            <p className="mt-2 text-[11px] font-medium tracking-[0.26em] uppercase text-[#f5efe6]/85 sm:text-xs">
              {WEDDING_DATA.couple.groomFirst} &amp; {WEDDING_DATA.couple.brideFirst} ·{" "}
              {WEDDING_DATA.venue.shortName}
            </p>
            <button
              type="button"
              onClick={handleOpenDoor}
              className="pointer-events-auto mt-5 inline-flex items-center gap-2.5 border border-[#d1ad77]/55 bg-[#8e5438] px-8 py-3.5 text-xs font-medium tracking-[0.24em] uppercase text-[#f5efe6] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition duration-300 hover:border-[#e6c896] hover:bg-[#a16143] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d1ad77]"
            >
              <DoorOpen className="h-4 w-4" />
              Open the Door
            </button>
            <span className="mt-3 text-[11px] tracking-[0.14em] text-[#f5efe6]/60">
              Click the bronze-inlaid doors or press above to enter
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Warm golden-ivory sanctuary dissolve veil during interior reveal */}
      {veilOpacity > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, #f6f0e6 0%, #eadac0 55%, #d6be9a 100%)",
            opacity: veilOpacity,
          }}
        />
      )}
    </div>
  );
};
