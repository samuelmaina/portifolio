import React, { useEffect, useRef } from "react";
import type * as ThreeTypes from "three";
import "../assets/styles/ParticleField.scss";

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

      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 80 : 180;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      const baseColor = new THREE.Color(isDark ? 0x22c55e : 0x16a34a);
      const highlightColor = new THREE.Color(isDark ? 0x86efac : 0x4ade80);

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

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: isMobile ? 0.1 : 0.085,
        vertexColors: true,
        transparent: true,
        opacity: isDark ? 0.85 : 0.6,
        sizeAttenuation: true,
        depthWrite: false,
        blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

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

      const positionAttr = geometry.getAttribute(
        "position"
      ) as ThreeTypes.BufferAttribute;
      const positionArray = positionAttr.array as Float32Array;
      const clock = new THREE.Clock();
      let frameId = 0;
      let running = false;
      let inView = true;

      const animate = () => {
        if (!running) return;
        frameId = requestAnimationFrame(animate);

        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        for (let i = 0; i < count; i += 1) {
          const yIndex = i * 3 + 1;
          positionArray[yIndex] += speeds[i] * delta * 0.35;
          if (positionArray[yIndex] > 4.5) positionArray[yIndex] = -4.5;
        }
        positionAttr.needsUpdate = true;

        points.rotation.y = elapsed * 0.035 + pointer.x * 0.18;
        points.rotation.x = Math.sin(elapsed * 0.18) * 0.07 + pointer.y * 0.12;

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
        geometry.dispose();
        material.dispose();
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
    <div className="particle-field" ref={containerRef} aria-hidden="true" />
  );
};

export default ParticleField;
