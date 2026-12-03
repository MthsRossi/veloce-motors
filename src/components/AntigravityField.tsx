import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  angle: number;
  size: number;
  alpha: number;
  phase: number;
  hue: 'platinum' | 'crimson';
}

export function AntigravityField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const buildParticles = (w: number, h: number) => {
      const list: Particle[] = [];
      // Responsive grid density with organic jitter (Antigravity micro-dash constellation)
      const spacing = w < 640 ? 48 : 42;
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (Math.random() - 0.5) * spacing * 0.55;
          const jitterY = (Math.random() - 0.5) * spacing * 0.55;
          const homeX = c * spacing + jitterX;
          const homeY = r * spacing + jitterY;
          list.push({
            x: homeX,
            y: homeY,
            homeX,
            homeY,
            vx: 0,
            vy: 0,
            angle: Math.random() * Math.PI * 2,
            size: 3.5 + Math.random() * 4.5,
            alpha: 0.14 + Math.random() * 0.22,
            phase: Math.random() * Math.PI * 2,
            hue: Math.random() < 0.22 ? 'crimson' : 'platinum',
          });
        }
      }
      particles = list;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles(width, height);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (pointer.active) {
        pointer.vx = (nx - pointer.x) * 0.65;
        pointer.vy = (ny - pointer.y) * 0.65;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = nx >= -80 && nx <= rect.width + 80 && ny >= -80 && ny <= rect.height + 80;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Decay pointer velocity smoothly
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      const influenceRadius = width < 640 ? 170 : 250;
      const influenceSq = influenceRadius * influenceRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle ambient wind-tunnel wave
        const driftX = Math.cos(time + p.phase + p.homeY * 0.004) * 5;
        const driftY = Math.sin(time * 0.9 + p.phase + p.homeX * 0.004) * 5;
        const targetX = p.homeX + driftX;
        const targetY = p.homeY + driftY;

        let energy = 0;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < influenceSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / influenceRadius;
            const eased = force * force;
            energy = eased;

            // Antigravity blend: subtle orbital swirl + aerodynamic repulsion + cursor wake
            const nx = dx / dist;
            const ny = dy / dist;
            const swirlX = -ny;
            const swirlY = nx;

            p.vx += (nx * 1.45 + swirlX * 0.95) * eased + pointer.vx * 0.065 * eased;
            p.vy += (ny * 1.45 + swirlY * 0.95) * eased + pointer.vy * 0.065 * eased;
          }
        }

        // Spring return to home position
        const springK = 0.042;
        const damping = 0.84;
        p.vx += (targetX - p.x) * springK;
        p.vy += (targetY - p.y) * springK;
        p.vx *= damping;
        p.vy *= damping;

        p.x += p.vx;
        p.y += p.vy;

        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 0.15) {
          const targetAngle = Math.atan2(p.vy, p.vx);
          p.angle += (targetAngle - p.angle) * 0.25;
        } else {
          p.angle += 0.006;
        }

        const stretch = p.size + Math.min(speed * 2.2, 16);
        const alpha = Math.min(0.92, p.alpha + energy * 0.65 + Math.min(speed * 0.04, 0.25));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.hue === 'crimson' || energy > 0.42) {
          ctx.strokeStyle = `rgba(200, 16, 46, ${alpha})`;
        } else {
          ctx.strokeStyle = `rgba(245, 245, 247, ${alpha * 0.85})`;
        }

        ctx.lineWidth = energy > 0.25 ? 1.6 : 1.15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-stretch * 0.5, 0);
        ctx.lineTo(stretch * 0.5, 0);
        ctx.stroke();
        ctx.restore();
      }

      // Soft gravitational halo right under the cursor
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          influenceRadius * 0.85
        );
        grad.addColorStop(0, 'rgba(200, 16, 46, 0.10)');
        grad.addColorStop(0.45, 'rgba(245, 245, 247, 0.04)');
        grad.addColorStop(1, 'rgba(5, 5, 7, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, influenceRadius * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
}
