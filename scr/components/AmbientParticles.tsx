import { useEffect, useRef } from 'react';

interface AmbientParticlesProps {
  mode?: 'ambient' | 'celebration';
  burstKey?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  twinkleOffset: number;
  isBurst?: boolean;
}

export function AmbientParticles({
  mode = 'ambient',
  burstKey = 0,
  className = '',
}: AmbientParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;

    const colors =
      mode === 'celebration'
        ? ['#D6AF62', '#F3DFA8', '#E9C87B', '#42C7D9']
        : ['#D6AF62', '#F0D99E', '#42C7D9', '#E9EEF7'];

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createAmbientParticle = (randomY = true): Particle => {
      const isCyan = Math.random() < (mode === 'celebration' ? 0.16 : 0.34);
      const color = isCyan
        ? '#42C7D9'
        : colors[Math.floor(Math.random() * (colors.length - 1))];
      const maxLife = 400 + Math.random() * 500;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10,
        vx: (Math.random() - 0.5) * (mode === 'celebration' ? 0.45 : 0.25),
        vy:
          mode === 'celebration'
            ? -(0.35 + Math.random() * 0.85)
            : -(0.12 + Math.random() * 0.32),
        size:
          mode === 'celebration'
            ? 1.3 + Math.random() * 2.8
            : 0.9 + Math.random() * 2.1,
        alpha: 0.2 + Math.random() * 0.55,
        life: randomY ? Math.random() * maxLife : 0,
        maxLife,
        color,
        twinkleOffset: Math.random() * Math.PI * 2,
      };
    };

    const spawnInitial = () => {
      const count =
        mode === 'celebration'
          ? Math.min(68, Math.max(28, Math.floor(width / 22)))
          : Math.min(46, Math.max(20, Math.floor(width / 32)));
      particlesRef.current = Array.from({ length: count }, () =>
        createAmbientParticle(true)
      );
    };

    resize();
    spawnInitial();

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particlesRef.current) {
        ctx.save();
        ctx.globalAlpha = p.alpha * 0.7;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      const handleReducedResize = () => {
        resize();
        spawnInitial();
        drawStatic();
      };
      window.addEventListener('resize', handleReducedResize);
      return () => {
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    let tick = 0;
    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        if (p.isBurst) {
          p.vy += 0.028;
          p.vx *= 0.992;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(tick * 1.9 + p.twinkleOffset);
        const fadeIn = Math.min(1, p.life / 35);
        const fadeOut = p.isBurst
          ? Math.max(0, 1 - p.life / p.maxLife)
          : Math.min(1, Math.max(0, (p.maxLife - p.life) / 80));
        const alpha = p.alpha * twinkle * fadeIn * fadeOut;

        if (alpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.isBurst ? 12 : 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (p.isBurst) {
          if (p.life < p.maxLife && p.y < height + 24) {
            nextParticles.push(p);
          }
        } else if (p.life >= p.maxLife || p.y < -18 || p.x < -18 || p.x > width + 18) {
          nextParticles.push(createAmbientParticle(false));
        } else {
          nextParticles.push(p);
        }
      }

      particlesRef.current = nextParticles;
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    const handleResize = () => {
      resize();
      spawnInitial();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode]);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const parent = canvas.parentElement;
    const width = parent ? parent.clientWidth : window.innerWidth;
    const height = parent ? parent.clientHeight : window.innerHeight;
    const cx = width * 0.5;
    const cy = height * 0.42;

    const burstColors = ['#D6AF62', '#F7E5B4', '#E9C87B', '#42C7D9'];
    const burstParticles: Particle[] = Array.from({ length: 44 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 44 + (Math.random() - 0.5) * 0.25;
      const speed = 1.4 + Math.random() * 3.8;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: 1.8 + Math.random() * 2.8,
        alpha: 0.9,
        life: 0,
        maxLife: 95 + Math.random() * 55,
        color: burstColors[i % burstColors.length],
        twinkleOffset: Math.random() * Math.PI * 2,
        isBurst: true,
      };
    });

    particlesRef.current.push(...burstParticles);
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
