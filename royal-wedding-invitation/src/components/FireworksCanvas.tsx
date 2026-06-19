import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  size: number;
  decay: number;
  gravity: number;
}

export default function FireworksCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    // Colors aligned with our palette plus festive sparkles:
    // Gold (#D4AF37), Rose Gold (#E8B4B8), soft pink (#FADADD), royal burgundy (#6D071A), champagne gold
    const colors = ['#D4AF37', '#FFF8F0', '#E8B4B8', '#6D071A', '#FADADD', '#FFF2CC', '#FFD700'];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const createExplosion = (x: number, y: number) => {
      const pCount = Math.floor(Math.random() * 60) + 70;
      const baseColor = colors[Math.floor(Math.random() * colors.length)];
      
      for (let i = 0; i < pCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.3 ? baseColor : colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          size: Math.random() * 2 + 1,
          decay: Math.random() * 0.015 + 0.008,
          gravity: 0.04,
        });
      }
    };

    let timer = 0;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn fireworks rocket paths that explode at peak
      timer++;
      if (timer % 32 === 0 || (timer < 100 && timer % 15 === 0)) {
        const x = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
        const y = Math.random() * (canvas.height * 0.45) + canvas.height * 0.15;
        createExplosion(x, y);
      }

      // Update and draw sparkles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;

        // Draw sparkle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    // Trigger initial burst in focus
    createExplosion(window.innerWidth / 2, window.innerHeight * 0.35);
    setTimeout(() => {
      createExplosion(window.innerWidth * 0.3, window.innerHeight * 0.25);
    }, 400);
    setTimeout(() => {
      createExplosion(window.innerWidth * 0.7, window.innerHeight * 0.28);
    }, 800);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
