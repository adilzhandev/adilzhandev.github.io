import React, { useEffect, useRef } from 'react';
import { THEMES, ThemeId } from '../data/themes';

interface GraphCursorTrailProps {
  theme: ThemeId;
  enabled: boolean;
}

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  secondary: boolean;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return [167, 139, 250];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export const GraphCursorTrail: React.FC<GraphCursorTrailProps> = ({ theme, enabled }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorsRef = useRef<{
    primary: [number, number, number];
    secondary: [number, number, number];
    isLight: boolean;
  }>({
    primary: [167, 139, 250],
    secondary: [56, 189, 248],
    isLight: false,
  });

  // Sync colors cleanly whenever theme changes
  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const p = styles.getPropertyValue('--accent-primary').trim() || '#a78bfa';
    const s = styles.getPropertyValue('--accent-secondary').trim() || '#38bdf8';
    colorsRef.current = {
      primary: hexToRgb(p),
      secondary: hexToRgb(s),
      isLight: Boolean(THEMES[theme].isLight),
    };
  }, [theme]);

  useEffect(() => {
    if (!enabled) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodes: GraphNode[] = [];
    const MAX_NODES = 38;
    const EDGE_DIST = 98;
    const CURSOR_EDGE_DIST = 112;

    let pointerX = -9999;
    let pointerY = -9999;
    let lastSpawnX = -9999;
    let lastSpawnY = -9999;
    let pointerActive = false;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const spawnNode = (x: number, y: number, speedScale = 1, maxLife = 0.85) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.12 + Math.random() * 0.24) * speedScale;
      nodes.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.5 + Math.random() * 1.15,
        life: maxLife,
        maxLife,
        secondary: Math.random() > 0.52,
      });
      if (nodes.length > MAX_NODES) {
        nodes.shift();
      }
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Update nodes
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        n.x += n.vx * (dt * 60);
        n.y += n.vy * (dt * 60);
        n.vx *= 0.985;
        n.vy *= 0.985;
        n.life -= dt;
        if (n.life <= 0) {
          nodes.splice(i, 1);
        }
      }

      if (nodes.length === 0) {
        rafId = null;
        return;
      }

      const { primary, secondary, isLight } = colorsRef.current;
      const edgeBaseAlpha = isLight ? 0.34 : 0.44;
      const nodeBaseAlpha = isLight ? 0.72 : 0.85;

      // Draw graph edges between nearby vertices
      ctx.lineWidth = 0.9;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const aRatio = Math.max(0, a.life / a.maxLife);

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < EDGE_DIST * EDGE_DIST) {
            const dist = Math.sqrt(distSq);
            const bRatio = Math.max(0, b.life / b.maxLife);
            const alpha = (1 - dist / EDGE_DIST) * Math.min(aRatio, bRatio) * edgeBaseAlpha;
            const col = a.secondary !== b.secondary ? secondary : primary;
            ctx.strokeStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Connect live cursor vertex to nearby nodes
        if (pointerActive) {
          const dx = a.x - pointerX;
          const dy = a.y - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < CURSOR_EDGE_DIST * CURSOR_EDGE_DIST) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / CURSOR_EDGE_DIST) * aRatio * (edgeBaseAlpha * 1.15);
            ctx.strokeStyle = `rgba(${primary[0]}, ${primary[1]}, ${primary[2]}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointerX, pointerY);
            ctx.stroke();
          }
        }
      }

      // Draw graph vertex nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const ratio = Math.max(0, n.life / n.maxLife);
        const col = n.secondary ? secondary : primary;
        ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${(ratio * nodeBaseAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * (0.55 + 0.45 * ratio), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = true;

      const dx = pointerX - lastSpawnX;
      const dy = pointerY - lastSpawnY;
      if (dx * dx + dy * dy >= 18 * 18) {
        spawnNode(pointerX, pointerY, 1, 0.85);
        lastSpawnX = pointerX;
        lastSpawnY = pointerY;
      }
      startLoop();
    };

    const onMouseDown = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = true;
      // Subtle mini-graph burst on click (BFS expansion feel)
      for (let i = 0; i < 5; i++) {
        spawnNode(pointerX, pointerY, 2.3, 0.72);
      }
      lastSpawnX = pointerX;
      lastSpawnY = pointerY;
      startLoop();
    };

    const onMouseLeave = () => {
      pointerActive = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      ctx.clearRect(0, 0, width, height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
};
