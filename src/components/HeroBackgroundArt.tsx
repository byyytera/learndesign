import React, { useEffect, useRef } from 'react';
import { ThemeMode, getThemeCanvasPalette } from '../lib/theme';

interface HeroBackgroundArtProps {
  paused: boolean;
  theme?: ThemeMode;
}

interface ParticleNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  isGold: boolean;
}

export const HeroBackgroundArt: React.FC<HeroBackgroundArtProps> = ({
  paused,
  theme = 'dark',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef<boolean>(paused);
  const themeRef = useRef<ThemeMode>(theme);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.65,
    y: 0.45,
    active: false,
  });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 1440;
    let height = 760;
    let rafId = 0;

    // Deterministic Golden-Ratio + Swiss Lattice particle constellation
    const nodes: ParticleNode[] = [];
    const totalNodes = 110;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalNodes; i++) {
      const t = (i + 1) / totalNodes;
      const radiusRatio = Math.sqrt(t);
      const angle = i * goldenAngle;

      const cx = i < 78 ? 0.68 : 0.25 + ((i - 78) % 6) * 0.14;
      const cy = i < 78 ? 0.46 : 0.22 + Math.floor((i - 78) / 6) * 0.14;
      const spreadX = i < 78 ? Math.cos(angle) * radiusRatio * 0.27 : Math.sin(i * 1.7) * 0.03;
      const spreadY = i < 78 ? Math.sin(angle) * radiusRatio * 0.36 : Math.cos(i * 1.3) * 0.03;

      const bx = Math.min(0.96, Math.max(0.05, cx + spreadX));
      const by = Math.min(0.92, Math.max(0.08, cy + spreadY));

      nodes.push({
        baseX: bx,
        baseY: by,
        x: bx,
        y: by,
        radius: i % 9 === 0 ? 2.8 : i % 3 === 0 ? 1.9 : 1.2,
        phase: i * 0.42,
        speed: 0.35 + (i % 5) * 0.12,
        isGold: i % 8 === 0,
      });
    }

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(420, Math.floor(rect?.height || 760));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
        active: true,
      };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let time = 0;

    const renderFrame = (animate: boolean) => {
      if (animate && !pausedRef.current && !prefersReduced) {
        time += 0.014;
      }

      const palette = getThemeCanvasPalette(themeRef.current);
      ctx.clearRect(0, 0, width, height);

      const pxOffset = pointerRef.current.active ? (pointerRef.current.x - 0.5) * 0.025 : 0;
      const pyOffset = pointerRef.current.active ? (pointerRef.current.y - 0.5) * 0.025 : 0;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const driftX = Math.sin(time * n.speed + n.phase) * 0.012;
        const driftY = Math.cos(time * (n.speed * 0.9) + n.phase) * 0.014;
        const depthFactor = n.isGold ? 1.4 : 0.8;
        n.x = (n.baseX + driftX + pxOffset * depthFactor) * width;
        n.y = (n.baseY + driftY + pyOffset * depthFactor) * height;
      }

      const maxDist = Math.min(width, height) * 0.19;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (a.isGold || b.isGold ? 0.24 : 0.14);
            ctx.strokeStyle =
              a.isGold || b.isGold
                ? palette.goldLine.replace('VAL', alpha.toFixed(3))
                : palette.blueLine.replace('VAL', alpha.toFixed(3));
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 0.65 + 0.35 * Math.sin(time * 2 + n.phase);
        if (n.isGold) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 2.1, 0, Math.PI * 2);
          ctx.fillStyle = palette.goldParticle.replace('VAL', (0.12 * pulse).toFixed(3));
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isGold
          ? palette.goldParticle.replace('VAL', (0.75 + pulse * 0.25).toFixed(3))
          : palette.blueParticle.replace('VAL', (0.38 + pulse * 0.38).toFixed(3));
        ctx.fill();
      }
    };

    renderFrame(false);

    const loop = () => {
      renderFrame(true);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const palette = getThemeCanvasPalette(theme);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      data-motion-paused={paused ? 'true' : 'false'}
      data-theme={theme}
      aria-hidden="true"
    >
      {/* Atmospheric Radial Glow */}
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{ background: palette.radialGlow }}
      />

      {/* Interactive Live Canvas Constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Architectural Vector Guides, Golden Ratio Rings & Bezier Layer */}
      <svg
        className="relative h-full w-full opacity-80"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="studio-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" stroke={palette.gridStroke} strokeWidth="1" />
          </pattern>
          <linearGradient id="bezier-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.handleAccent} stopOpacity="0.14" />
            <stop offset="50%" stopColor={palette.handleAccent} stopOpacity="0.72" />
            <stop
              offset="100%"
              stopColor={theme === 'light' ? '#D97706' : '#FACC15'}
              stopOpacity="0.65"
            />
          </linearGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#studio-grid)" />

        <line
          x1="0"
          y1="144"
          x2="1440"
          y2="144"
          stroke={palette.orbitBlue}
          strokeWidth="1"
          strokeDasharray="6 8"
          className="hero-art-dash"
        />
        <line
          x1="0"
          y1="628"
          x2="1440"
          y2="628"
          stroke={palette.gridStroke}
          strokeWidth="1"
        />
        <line
          x1="820"
          y1="0"
          x2="820"
          y2="760"
          stroke={palette.orbitBlue}
          strokeWidth="1"
          strokeDasharray="18 10"
          className="hero-line-sweep"
        />
        <line
          x1="120"
          y1="720"
          x2="1320"
          y2="40"
          stroke={palette.orbitGold}
          strokeWidth="0.9"
          strokeDasharray="12 14"
          className="hero-line-sweep"
        />

        {/* Registration marks */}
        <g stroke={palette.orbitGold} strokeWidth="1.2" className="hero-art-pulse">
          <path d="M808 144 h24 M820 132 v24" />
          <path d="M132 144 h18 M141 135 v18" stroke={palette.orbitBlue} />
        </g>

        {/* Golden Ratio Orbit */}
        <g className="hero-art-orbit" style={{ transformOrigin: '1040px 360px' }}>
          <circle
            cx="1040"
            cy="360"
            r="240"
            stroke={palette.orbitBlue}
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle cx="1040" cy="360" r="148" stroke={palette.orbitGold} strokeWidth="1" strokeDasharray="36 8" />
        </g>

        {/* Vector Bézier Curve + Tangent Handles */}
        <path
          className="hero-art-dash"
          d="M 60 630 C 310 560, 480 680, 740 460 S 1120 170, 1400 240"
          stroke="url(#bezier-stroke)"
          strokeWidth="1.8"
          strokeDasharray="10 6"
          fill="none"
        />

        <g className="hero-art-handle">
          <line x1="650" y1="535" x2="830" y2="385" stroke={palette.orbitBlue} strokeWidth="1.2" />
          <rect
            x="735"
            y="455"
            width="10"
            height="10"
            fill={theme === 'light' ? '#D97706' : '#FACC15'}
            stroke={palette.handleFill}
            strokeWidth="1.5"
          />
          <circle cx="650" cy="535" r="4.5" fill={palette.handleFill} stroke={palette.handleAccent} strokeWidth="1.8" />
          <circle cx="830" cy="385" r="4.5" fill={palette.handleFill} stroke={palette.handleAccent} strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
};
