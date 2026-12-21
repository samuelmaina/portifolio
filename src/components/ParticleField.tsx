import React, { useEffect, useRef } from "react";
import type * as ThreeTypes from "three";

interface ParticleFieldProps {
  mode?: string;
}

const ParticleField: React.FC<ParticleFieldProps> = ({ mode = "dark" }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const testCanvas = document.createElement("canvas");
    const supportsWebGL =
      typeof window !== "undefined" &&
      !!window.WebGLRenderingContext &&
      !!(testCanvas.getContext("webgl2") || testCanvas.getContext("webgl"));
    if (!supportsWebGL) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const init = async () => {
      let threeModule: typeof import("three");
      try {
        threeModule = await import("three");
      } catch (error) {
        return;
      }
      if (disposed) return;

      const THREE = threeModule;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDark = mode === "dark";

      let renderer: ThreeTypes.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch (error) {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 10;

      const networkGroup = new THREE.Group();
      scene.add(networkGroup);

      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 55 : 110;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      const accentHex = isDark ? 0x22c55e : 0x16a34a;
      const highlightHex = isDark ? 0x86efac : 0x4ade80;
      const baseColor = new THREE.Color(accentHex);
      const highlightColor = new THREE.Color(highlightHex);

      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 17;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 7;

        const color = baseColor
          .clone()
          .lerp(highlightColor, Math.random() * 0.8);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;

        speeds[i] = 0.12 + Math.random() * 0.35;
      }

      // Particles
      const particlesGeometry = new THREE.BufferGeometry();
      particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      particlesGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
      );

      const baseParticleOpacity = isDark ? 0.85 : 0.6;
      const particlesMaterial = new THREE.PointsMaterial({
        size: isMobile ? 0.1 : 0.085,
        vertexColors: true,
        transparent: true,
        opacity: baseParticleOpacity,
        sizeAttenuation: true,
        depthWrite: false,
        blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });

      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      networkGroup.add(particles);

      // Constellation lines between nearby particles
      const maxConnections = 300;
      const linePositions = new Float32Array(maxConnections * 6);
      const linesGeometry = new THREE.BufferGeometry();
      const linePositionAttr = new THREE.BufferAttribute(linePositions, 3);
      linesGeometry.setAttribute("position", linePositionAttr);
      linesGeometry.setDrawRange(0, 0);

      const baseLineOpacity = isDark ? 0.28 : 0.22;
      const linesMaterial = new THREE.LineBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: baseLineOpacity,
        depthWrite: false,
        blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });

      const lines = new THREE.LineSegments(linesGeometry, linesMaterial);
      networkGroup.add(lines);

      // Rotating wireframe shell
      const shellGeometry = new THREE.IcosahedronGeometry(2.4, 1);
      const shellMaterial = new THREE.MeshBasicMaterial({
        color: accentHex,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.14 : 0.16,
        depthWrite: false,
      });
      const shell = new THREE.Mesh(shellGeometry, shellMaterial);
      shell.position.set(0, 0, -1.5);
      networkGroup.add(shell);

      // Slow orbit ring
      const ringGeometry = new THREE.TorusGeometry(3.4, 0.012, 6, 140);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: highlightHex,
        transparent: true,
        opacity: isDark ? 0.22 : 0.25,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.z = -1.5;
      ring.rotation.x = Math.PI / 2.6;
      ring.rotation.y = 0.4;
      networkGroup.add(ring);

      const resize = () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        if (prefersReducedMotion) renderer.render(scene, camera);
      };
      resize();

      let resizeObserver: ResizeObserver | undefined;
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
      } else {
        window.addEventListener("resize", resize);
      }

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (event: PointerEvent) => {
        pointer.x = event.clientX / window.innerWidth - 0.5;
        pointer.y = event.clientY / window.innerHeight - 0.5;
      };

      const positionAttr = particlesGeometry.getAttribute(
        "position"
      ) as ThreeTypes.BufferAttribute;
      const positionArray = positionAttr.array as Float32Array;
      const maxDistanceSq = 2.4 * 2.4;

      const updateScene = (elapsed: number, delta: number) => {
        for (let i = 0; i < count; i += 1) {
          const yIndex = i * 3 + 1;
          positionArray[yIndex] += speeds[i] * delta * 0.35;
          if (positionArray[yIndex] > 4.5) positionArray[yIndex] = -4.5;
        }
        positionAttr.needsUpdate = true;

        let connectionCount = 0;
        for (let i = 0; i < count; i += 1) {
          const ix = i * 3;
          for (let j = i + 1; j < count; j += 1) {
            const jx = j * 3;
            const dx = positionArray[ix] - positionArray[jx];
            const dy = positionArray[ix + 1] - positionArray[jx + 1];
            const dz = positionArray[ix + 2] - positionArray[jx + 2];
            if (dx * dx + dy * dy + dz * dz < maxDistanceSq) {
              const base = connectionCount * 6;
              linePositions[base] = positionArray[ix];
              linePositions[base + 1] = positionArray[ix + 1];
              linePositions[base + 2] = positionArray[ix + 2];
              linePositions[base + 3] = positionArray[jx];
              linePositions[base + 4] = positionArray[jx + 1];
              linePositions[base + 5] = positionArray[jx + 2];
              connectionCount += 1;
              if (connectionCount >= maxConnections) break;
            }
          }
          if (connectionCount >= maxConnections) break;
        }
        linePositionAttr.needsUpdate = true;
        linesGeometry.setDrawRange(0, connectionCount * 2);

        particlesMaterial.opacity =
          baseParticleOpacity + Math.sin(elapsed * 1.1) * 0.05;
        linesMaterial.opacity =
          baseLineOpacity + Math.sin(elapsed * 0.9 + 1) * 0.04;

        shell.rotation.y = elapsed * 0.18;
        shell.rotation.x = elapsed * 0.11;
        shell.scale.setScalar(1 + Math.sin(elapsed * 0.7) * 0.04);

        ring.rotation.z = elapsed * 0.12;
        ring.rotation.y = 0.4 + Math.sin(elapsed * 0.25) * 0.2;

        networkGroup.rotation.y = elapsed * 0.04 + pointer.x * 0.22;
        networkGroup.rotation.x =
          Math.sin(elapsed * 0.15) * 0.06 + pointer.y * 0.14;
      };

      const clock = new THREE.Clock();
      let frameId = 0;
      let running = false;
      let inView = true;

      const animate = () => {
        if (!running) return;
        frameId = requestAnimationFrame(animate);

        const delta = Math.min(clock.getDelta(), 0.05);
        updateScene(clock.elapsedTime, delta);
        renderer.render(scene, camera);
      };

      const start = () => {
        if (prefersReducedMotion || running || document.hidden) return;
        running = true;
        frameId = requestAnimationFrame(animate);
      };

      const stop = () => {
        running = false;
        cancelAnimationFrame(frameId);
      };

      let intersectionObserver: IntersectionObserver | undefined;
      if (!prefersReducedMotion) {
        if (typeof IntersectionObserver !== "undefined") {
          intersectionObserver = new IntersectionObserver(
            (entries) => {
              inView = entries[0].isIntersecting;
              if (inView) {
                start();
              } else {
                stop();
              }
            },
            { threshold: 0 }
          );
          intersectionObserver.observe(container);
        } else {
          start();
        }
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      } else {
        updateScene(0, 0);
        renderer.render(scene, camera);
      }

      const onVisibilityChange = () => {
        if (!document.hidden && inView) {
          start();
        } else {
          stop();
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      cleanup = () => {
        stop();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", resize);
        intersectionObserver?.disconnect();
        resizeObserver?.disconnect();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        linesGeometry.dispose();
        linesMaterial.dispose();
        shellGeometry.dispose();
        shellMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    init();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [mode]);

  return (
    <div
      className="particle-field pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-hidden opacity-90 max-md:opacity-75 [&_canvas]:block [&_canvas]:!h-full [&_canvas]:!w-full"
      ref={containerRef}
      aria-hidden="true"
    />
  );
};

export default ParticleField;
