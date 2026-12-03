"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import type { EntranceStage } from "./ClaspMedallion";

interface KabaWebGLStageProps {
  stage: EntranceStage;
  pointerOffset: { x: number; y: number };
  onIntroComplete: () => void;
  onUnfoldComplete: () => void;
  onTriggerOpen: () => void;
}

const LEFT_KABA_IMG = "/images/kaba/kaba-left.jpg";
const RIGHT_KABA_IMG = "/images/kaba/kaba-right.jpg";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpen;
  uniform float uSide;
  uniform float uOpenTravel;
  uniform vec2 uWingSize;

  varying vec2 vUv;
  varying float vFoldShade;
  varying float vCurl;

  void main() {
    vUv = uv;

    // 0.0 at center meeting seam, 1.0 at outer edge of viewport
    float distFromSeam = uSide < 0.0 ? (1.0 - uv.x) : uv.x;
    float innerWeight = 1.0 - distFromSeam;

    // Part naturally near chest/waist height first, trailing softly at top & hem
    float handHeight = exp(-pow((uv.y - 0.48) * 1.85, 2.0));
    float localOpen = clamp((uOpen * 1.26) - (1.0 - handHeight) * 0.16 - distFromSeam * 0.11, 0.0, 1.0);
    localOpen = smoothstep(0.0, 1.0, localOpen);

    vec3 pos = position;

    // Gentle living ceremonial drape breathing wave at rest
    float restWave = sin(uv.y * 4.8 - uTime * 0.85 + distFromSeam * 3.5) * 0.028 * (0.3 + 0.7 * innerWeight);
    float secondaryBreath = cos(uv.y * 2.4 + uTime * 0.55 - distFromSeam * 2.0) * 0.018;

    // Dynamic accordion pleats & edge curl during unfolding
    float midMotion = sin(localOpen * 3.14159265);
    float pleatPhase = distFromSeam * 16.5 - localOpen * 5.2 + uv.y * 1.4;
    float dynamicPleats = sin(pleatPhase) * (0.11 * midMotion + 0.055 * localOpen) * (0.35 + 0.65 * innerWeight);

    // Subtle forward curl at the parting embroidered border as it unclasps
    float edgeCurl = pow(innerWeight, 2.4) * (0.26 * midMotion + 0.08 * localOpen);

    // Subtle fabric bunching inward along X as the wing sweeps outward
    float gatherCompress = (1.0 - localOpen * 0.18) * pos.x;
    float sweepX = uSide * localOpen * uOpenTravel;

    pos.x = gatherCompress + sweepX;
    pos.z += restWave + secondaryBreath + dynamicPleats + edgeCurl;

    // Analytical slope approximation for realistic velvet & gold highlight modulation
    float slope = cos(pleatPhase) * (0.45 * midMotion + 0.25 * localOpen)
                + cos(uv.y * 4.8 - uTime * 0.85 + distFromSeam * 3.5) * 0.12;
    vFoldShade = clamp(slope, -1.0, 1.0);
    vCurl = midMotion * innerWeight;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uSide;
  uniform float uReveal;
  uniform float uOpen;
  uniform float uTime;
  uniform vec2 uLightPos;
  uniform vec2 uWingSize;

  varying vec2 vUv;
  varying float vFoldShade;
  varying float vCurl;

  void main() {
    float distFromSeam = uSide < 0.0 ? (1.0 - vUv.x) : vUv.x;
    float wingAspect = uWingSize.x / max(uWingSize.y, 0.001);

    // Preserve natural embroidery proportions across mobile, tablet, and wide desktop
    float fabricSpan = clamp(0.56 / wingAspect, 0.36, 1.0);
    float rawT = distFromSeam / fabricSpan;

    // On narrow portrait phones, gently focus around the gold border & adjacent folds
    float mobileZoom = mix(0.68, 1.0, smoothstep(0.20, 0.45, wingAspect));
    float t = rawT * mobileZoom;

    // Seamless velvet-only reflection when desktop viewport exceeds primary photo width
    float period = 0.46;
    float extra = max(t - 1.0, 0.0);
    float phase = mod(extra, period * 2.0);
    float mirrored = 1.0 - (phase <= period ? phase : (period * 2.0 - phase));
    float tEff = t <= 1.0 ? t : mirrored;

    // Crop cleanly into the pure Kaba velvet + gold tilf embroidery bounds
    float texU = uSide < 0.0
      ? mix(0.838, 0.195, tEff)
      : mix(0.278, 0.842, tEff);

    // Trim top shoulder curvature so both wings drape seamlessly full-height
    float texV = mix(0.05, 0.865, vUv.y);

    vec3 texColor = texture2D(uTexture, vec2(texU, texV)).rgb;

    // Detect champagne-gold embroidery threads via warm luminance & green-channel chroma
    float goldMask = smoothstep(0.16, 0.46, texColor.g) * smoothstep(0.03, 0.22, texColor.r - texColor.b);

    // Center seam shadow before parting so the two halves meet with physical depth
    float seamShadow = smoothstep(0.0, 0.032, distFromSeam);
    float seamDepth = mix(0.45, 1.0, seamShadow);

    // Outer chiaroscuro vignette framing the edges in rich burgundy shadow
    float outerVignette = 1.0 - smoothstep(0.58, 1.05, distFromSeam) * 0.42;

    // Screen-space normalized coordinates for dynamic candlelight spotlight
    float screenX = uSide < 0.0 ? -(1.0 - vUv.x) : vUv.x;
    vec2 surfacePos = vec2(screenX * 0.9, (vUv.y - 0.5) * 1.4);

    // Ambient breathing highlight + interactive pointer light sweep
    vec2 lightCenter = vec2(uLightPos.x * 0.65, uLightPos.y * 0.65);
    float distToLight = length(surfacePos - lightCenter);
    float spotLight = exp(-distToLight * distToLight * 1.65);

    // Dramatic dark-to-light cinematic intro reveal
    float introSpotlight = exp(-length(surfacePos * vec2(0.95, 0.72)) * (2.6 - 1.75 * uReveal));
    float illumination = mix(0.015, 0.68, uReveal) + spotLight * (0.48 * uReveal) + introSpotlight * (0.38 * uReveal);

    // Modulate fold lighting from vertex cloth wave slope
    float foldLight = 1.0 + vFoldShade * 0.24 + vCurl * 0.16;

    // Champagne-gold anisotropic metallic shimmer catching the moving light
    float shimmerWave = 0.5 + 0.5 * sin(vUv.y * 18.0 - uTime * 1.4 + distFromSeam * 8.0);
    float goldSpec = goldMask * pow(spotLight, 1.35) * (0.55 + 0.45 * shimmerWave) * uReveal;
    vec3 goldHighlight = vec3(1.0, 0.89, 0.62) * goldSpec * 0.85;

    // Subtle burgundy velvet rim sheen on ridges
    vec3 velvetSheen = (1.0 - goldMask) * vec3(0.32, 0.05, 0.11) * max(vFoldShade, 0.0) * spotLight * uReveal;

    vec3 finalColor = texColor * illumination * foldLight * seamDepth * outerVignette + goldHighlight + velvetSheen;

    // Soft feathered outer reveal edge as wings glide open
    float alpha = 1.0;
    if (uOpen > 0.02) {
      float edgeFeather = smoothstep(0.0, 0.035, distFromSeam);
      alpha = mix(1.0, edgeFeather, smoothstep(0.02, 0.25, uOpen));
    }

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const KabaWebGLStage: React.FC<KabaWebGLStageProps> = ({
  stage,
  pointerOffset,
  onIntroComplete,
  onUnfoldComplete,
  onTriggerOpen,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  const stageRef = useRef<EntranceStage>(stage);
  const pointerRef = useRef(pointerOffset);
  const callbacksRef = useRef({ onIntroComplete, onUnfoldComplete });

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    pointerRef.current = pointerOffset;
  }, [pointerOffset]);

  useEffect(() => {
    callbacksRef.current = { onIntroComplete, onUnfoldComplete };
  }, [onIntroComplete, onUnfoldComplete]);

  useEffect(() => {
    const triggerFallback = () => {
      window.setTimeout(() => {
        setUseFallback(true);
      }, 0);
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      triggerFallback();
      if (stageRef.current === "intro") {
        window.setTimeout(() => callbacksRef.current.onIntroComplete(), 180);
      }
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      triggerFallback();
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      triggerFallback();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fov = 38;
    const cameraZ = 5.0;
    const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 30);
    camera.position.set(0, 0, cameraZ);

    const loader = new THREE.TextureLoader();
    const leftTex = loader.load(LEFT_KABA_IMG, undefined, undefined, triggerFallback);
    const rightTex = loader.load(RIGHT_KABA_IMG, undefined, undefined, triggerFallback);

    leftTex.colorSpace = THREE.SRGBColorSpace;
    rightTex.colorSpace = THREE.SRGBColorSpace;
    leftTex.minFilter = THREE.LinearMipmapLinearFilter;
    rightTex.minFilter = THREE.LinearMipmapLinearFilter;

    const sharedUniforms = {
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uOpen: { value: 0 },
      uLightPos: { value: new THREE.Vector2(0, 0.1) },
      uWingSize: { value: new THREE.Vector2(1, 1) },
      uOpenTravel: { value: 2.0 },
    };

    const leftMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        ...sharedUniforms,
        uTexture: { value: leftTex },
        uSide: { value: -1.0 },
      },
    });

    const rightMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        ...sharedUniforms,
        uTexture: { value: rightTex },
        uSide: { value: 1.0 },
      },
    });

    let leftGeo = new THREE.PlaneGeometry(1, 1, 56, 72);
    let rightGeo = new THREE.PlaneGeometry(1, 1, 56, 72);

    const leftMesh = new THREE.Mesh(leftGeo, leftMat);
    const rightMesh = new THREE.Mesh(rightGeo, rightMat);
    scene.add(leftMesh, rightMesh);

    const setSharedUniform = <K extends keyof typeof sharedUniforms>(
      key: K,
      value: (typeof sharedUniforms)[K]["value"]
    ) => {
      leftMat.uniforms[key].value = value;
      rightMat.uniforms[key].value = value;
    };

    const updateLayout = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const visibleHeight = 2 * Math.tan((fov * Math.PI) / 360) * cameraZ;
      const visibleWidth = visibleHeight * (width / height);

      const wingWidth = visibleWidth * 0.52;
      const wingHeight = visibleHeight * 1.06;

      leftGeo.dispose();
      rightGeo.dispose();
      leftGeo = new THREE.PlaneGeometry(wingWidth, wingHeight, 56, 72);
      rightGeo = new THREE.PlaneGeometry(wingWidth, wingHeight, 56, 72);
      leftMesh.geometry = leftGeo;
      rightMesh.geometry = rightGeo;

      leftMesh.position.set(-wingWidth * 0.498, 0, 0);
      rightMesh.position.set(wingWidth * 0.498, 0, 0);

      leftMat.uniforms.uWingSize.value.set(wingWidth, wingHeight);
      rightMat.uniforms.uWingSize.value.set(wingWidth, wingHeight);
      const isDesktop = width >= 1024;
      setSharedUniform(
        "uOpenTravel",
        isDesktop ? visibleWidth * 0.54 : visibleWidth * 0.62
      );
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      triggerFallback();
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    let rafId = 0;
    let lastTime = performance.now();
    let prevStage: EntranceStage = stageRef.current;
    let elapsedTime = 0;
    let revealProgress = stageRef.current === "intro" ? 0 : 1;
    let openProgress =
      stageRef.current === "revealed" ||
      stageRef.current === "exiting" ||
      stageRef.current === "unfolding"
        ? 1
        : 0;
    let introNotified = stageRef.current !== "intro";
    let unfoldNotified =
      stageRef.current === "revealed" || stageRef.current === "exiting";
    const smoothLight = new THREE.Vector2(0, 0.12);

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      elapsedTime += dt;
      setSharedUniform("uTime", elapsedTime);

      const curStage = stageRef.current;
      if (curStage !== prevStage) {
        if (
          curStage === "resetting" ||
          (curStage === "intro" && prevStage !== "resetting")
        ) {
          revealProgress = 0;
          openProgress = 0;
          introNotified = false;
          unfoldNotified = false;
        }
        prevStage = curStage;
      }

      if (curStage === "resetting") {
        setSharedUniform("uReveal", 0);
        setSharedUniform("uOpen", 0);
      } else if (curStage === "intro") {
        revealProgress = Math.min(revealProgress + dt / 1.75, 1);
        const easedReveal = 1 - Math.pow(1 - revealProgress, 3);
        setSharedUniform("uReveal", easedReveal);
        setSharedUniform("uOpen", 0);
        if (revealProgress >= 1 && !introNotified) {
          introNotified = true;
          callbacksRef.current.onIntroComplete();
        }
      } else {
        revealProgress = 1;
        setSharedUniform("uReveal", 1);
        introNotified = true;
      }

      if (curStage === "unfolding") {
        openProgress = Math.min(openProgress + dt / 1.85, 1);
        const t = openProgress;
        const easedOpen =
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setSharedUniform("uOpen", easedOpen);

        if (openProgress >= 1 && !unfoldNotified) {
          unfoldNotified = true;
          callbacksRef.current.onUnfoldComplete();
        }
      } else if (curStage === "revealed" || curStage === "exiting") {
        openProgress = 1;
        setSharedUniform("uOpen", 1);
        unfoldNotified = true;
      }

      const targetX = pointerRef.current.x + Math.sin(elapsedTime * 0.55) * 0.14;
      const targetY = pointerRef.current.y + Math.cos(elapsedTime * 0.42) * 0.1;
      smoothLight.x += (targetX - smoothLight.x) * Math.min(dt * 4.5, 1);
      smoothLight.y += (targetY - smoothLight.y) * Math.min(dt * 4.5, 1);
      leftMat.uniforms.uLightPos.value.copy(smoothLight);
      rightMat.uniforms.uLightPos.value.copy(smoothLight);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateLayout);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      leftGeo.dispose();
      rightGeo.dispose();
      leftMat.dispose();
      rightMat.dispose();
      leftTex.dispose();
      rightTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Re-sync fallback timers for reduced-motion or non-WebGL browsers
  useEffect(() => {
    if (!useFallback) return;
    if (stage === "intro") {
      const timer = window.setTimeout(onIntroComplete, 350);
      return () => window.clearTimeout(timer);
    }
    if (stage === "unfolding") {
      const timer = window.setTimeout(onUnfoldComplete, 1200);
      return () => window.clearTimeout(timer);
    }
  }, [useFallback, stage, onIntroComplete, onUnfoldComplete]);

  if (useFallback) {
    const isClosed = stage === "intro" || stage === "ready" || stage === "resetting";
    return (
      <div
        onClick={stage === "ready" ? onTriggerOpen : undefined}
        className={`fixed inset-0 z-20 overflow-hidden ${
          stage === "revealed" || stage === "exiting" ? "pointer-events-none" : ""
        }`}
      >
        <motion.div
          initial={false}
          animate={{
            x: isClosed ? "0%" : "-102%",
            opacity: stage === "intro" ? 0.45 : 1,
          }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#24060D] shadow-[8px_0_40px_rgba(0,0,0,0.8)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LEFT_KABA_IMG}
            alt="Left side of Ethiopian burgundy velvet ceremonial Kaba cloak with gold embroidery"
            className="h-full w-full object-cover object-right"
          />
        </motion.div>
        <motion.div
          initial={false}
          animate={{
            x: isClosed ? "0%" : "102%",
            opacity: stage === "intro" ? 0.45 : 1,
          }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#24060D] shadow-[-8px_0_40px_rgba(0,0,0,0.8)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={RIGHT_KABA_IMG}
            alt="Right side of Ethiopian burgundy velvet ceremonial Kaba cloak with gold embroidery"
            className="h-full w-full object-cover object-left"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={stage === "ready" ? onTriggerOpen : undefined}
      aria-hidden="true"
      className={`fixed inset-0 z-20 ${
        stage === "ready"
          ? "cursor-pointer pointer-events-auto"
          : "pointer-events-none"
      }`}
    />
  );
};
