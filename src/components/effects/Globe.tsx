import { useEffect, useRef } from "react";

/**
 * Sphère de particules 3D (projetée sur canvas, sans WebGL lourd).
 * Rotation continue, inclinaison réactive au mouvement de la souris.
 */
export default function Globe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const target = { x: 0.35, y: 0.25 };
    const current = { x: 0.35, y: 0.25 };
    let rotation = 0;

    // Points répartis sur la sphère (distribution de Fibonacci)
    const POINTS = 420;
    const base: { x: number; y: number; z: number }[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < POINTS; i++) {
      const y = 1 - (i / (POINTS - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      base.push({ x: Math.cos(theta) * rad, y, z: Math.sin(theta) * rad });
    }

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.38;
      // Légers anneaux orbitaux
      ctx.save();
      ctx.strokeStyle = "rgba(249, 115, 22, 0.18)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.35, R * 0.52, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.22, R * 0.46, 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const cosX = Math.cos(current.x);
      const sinX = Math.sin(current.x);
      const cosY = Math.cos(rotation);
      const sinY = Math.sin(rotation);

      const projected: { px: number; py: number; z: number }[] = [];
      for (const p of base) {
        // Rotation Y puis X
        let x = p.x * cosY - p.z * sinY;
        let z = p.x * sinY + p.z * cosY;
        let y = p.y * cosX - z * sinX;
        z = p.y * sinX + z * cosX;
        projected.push({ px: cx + x * R, py: cy + y * R, z });
      }

      // Connexions entre points proches sur la face avant
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < 0.1) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z < 0.1) continue;
          const d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < R * 0.22) {
            ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - d / (R * 0.22)) * 0.28})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      for (const p of projected) {
        const depth = (p.z + 1) / 2; // 0 arrière → 1 avant
        const size = 0.8 + depth * 2.1;
        const alpha = 0.12 + depth * 0.85;
        ctx.fillStyle =
          depth > 0.72
            ? `rgba(251, 191, 36, ${alpha})`
            : `rgba(249, 115, 22, ${alpha})`;
        ctx.shadowColor = depth > 0.7 ? "rgba(251,191,36,0.9)" : "rgba(249,115,22,0.6)";
        ctx.shadowBlur = depth * 8;
        ctx.beginPath();
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      void t;
    };

    const step = () => {
      if (!running) return;
      rotation += 0.0035;
      current.x += (target.x - current.x) * 0.05;
      current.y += (target.y - current.y) * 0.05;
      draw(performance.now());
      raf = requestAnimationFrame(step);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      target.x = 0.35 + ny * 0.35;
      target.y = 0.25 + nx * 0.4;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduced) raf = requestAnimationFrame(step);
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduced) raf = requestAnimationFrame(step);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
      role="presentation"
    />
  );
}
