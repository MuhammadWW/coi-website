"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export interface GlobeProps {
  className?: string;
  /** Auto-rotation speed in radians per frame; pass 0 to pause. */
  speed?: number;
  /** Initial pole tilt (radians). */
  theta?: number;
  /** Whether to allow drag-to-rotate. */
  interactive?: boolean;
  /** Marker locations as [lat, lng, sizeFactor]. */
  markers?: Array<[number, number, number]>;
}

const DEFAULT_MARKERS: Array<[number, number, number]> = [
  // Americas
  [37.7595, -122.4367, 0.07],
  [40.7128, -74.006, 0.07],
  [47.6062, -122.3321, 0.06],
  [41.8781, -87.6298, 0.05],
  [29.7604, -95.3698, 0.05],
  [45.4215, -75.6972, 0.05],
  [-23.5505, -46.6333, 0.06],
  [19.4326, -99.1332, 0.05],
  // Europe
  [51.5074, -0.1278, 0.07],
  [52.52, 13.405, 0.06],
  [48.8566, 2.3522, 0.06],
  [53.3498, -6.2603, 0.05],
  [60.1699, 24.9384, 0.05],
  [59.3293, 18.0686, 0.05],
  [41.9028, 12.4964, 0.05],
  // Middle East / Africa
  [25.2048, 55.2708, 0.06],
  [-33.9249, 18.4241, 0.05],
  [-26.2041, 28.0473, 0.05],
  [32.0853, 34.7818, 0.05],
  // Asia / Pacific
  [35.6762, 139.6503, 0.07],
  [22.3193, 114.1694, 0.06],
  [1.3521, 103.8198, 0.06],
  [37.5665, 126.978, 0.05],
  [19.076, 72.8777, 0.06],
  [28.6139, 77.209, 0.05],
  [-33.8688, 151.2093, 0.06],
  [-37.8136, 144.9631, 0.05],
  [-36.8485, 174.7633, 0.05],
];

export default function Globe({
  className = "",
  speed = 0.005,
  theta = 0.3,
  interactive = true,
  markers = DEFAULT_MARKERS,
}: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 0;
    let width = canvas.offsetWidth || 1;
    let height = canvas.offsetHeight || 1;
    let rafId = 0;
    let destroyed = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const onResize = () => {
      if (destroyed || !canvas) return;
      width = canvas.offsetWidth || width;
      height = canvas.offsetHeight || height;
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * 2,
      height: height * 2,
      phi: 0,
      theta,
      dark: 0,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.32, 0.32, 0.32],
      markerColor: [10 / 255, 10 / 255, 10 / 255],
      glowColor: [1, 1, 1],
      opacity: 1,
      markers: markers.map(([lat, lng, size]) => ({
        location: [lat, lng],
        size,
      })),
    });

    const tick = () => {
      if (destroyed) return;
      if (pointerInteracting.current === null) {
        phi += speed;
      }
      globe.update({
        phi: phi + pointerInteractionMovement.current,
        theta,
        width: width * 2,
        height: height * 2,
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // pointer interaction
    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
      pointerInteracting.current =
        e.clientX - pointerInteractionMovement.current;
      canvas.style.cursor = "grabbing";
    };
    const endInteraction = () => {
      pointerInteracting.current = null;
      canvas.style.cursor = "grab";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (pointerInteracting.current !== null) {
        const delta = e.clientX - pointerInteracting.current;
        pointerInteractionMovement.current = delta * 0.005;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (pointerInteracting.current !== null && e.touches[0]) {
        const delta = e.touches[0].clientX - pointerInteracting.current;
        pointerInteractionMovement.current = delta * 0.01;
      }
    };

    if (interactive) {
      canvas.style.cursor = "grab";
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointerup", endInteraction);
      canvas.addEventListener("pointercancel", endInteraction);
      canvas.addEventListener("pointerout", endInteraction);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    }

    // Reveal once first frame is rendered to avoid the white flash.
    const reveal = () => {
      if (canvas) canvas.style.opacity = "1";
    };
    const t = window.setTimeout(reveal, 80);

    return () => {
      destroyed = true;
      window.clearTimeout(t);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      if (interactive) {
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointerup", endInteraction);
        canvas.removeEventListener("pointercancel", endInteraction);
        canvas.removeEventListener("pointerout", endInteraction);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("touchmove", onTouchMove);
      }
      globe.destroy();
    };
  }, [speed, theta, interactive, markers]);

  return (
    <div
      className={className}
      style={{
        width: "100%",
        aspectRatio: "1 / 1",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          contain: "layout paint size",
          opacity: 0,
          transition: "opacity 0.6s ease",
          touchAction: "pan-y",
        }}
      />
    </div>
  );
}
