import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
}

export const CitySkylineCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars: Star[] = [];

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Calm twilight sky gradient matching the official Cloud City poster ramp
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#120C24');
      skyGrad.addColorStop(0.45, '#18102E');
      skyGrad.addColorStop(1, '#22173D');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Seed crisp, static pinpoint stars (no blurred orbs, no glow loops)
      if (stars.length === 0) {
        const count = Math.min(120, Math.floor((width * height) / 14000));
        for (let i = 0; i < count; i++) {
          stars.push({
            x: Math.random(),
            y: Math.random() * 0.85,
            size: Math.random() < 0.8 ? 0.8 : 1.25,
            alpha: 0.16 + Math.random() * 0.36,
          });
        }
      }

      ctx.fillStyle = '#EAE2F6';
      for (const star of stars) {
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const handleResize = () => {
      stars = [];
      draw();
    };

    draw();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
