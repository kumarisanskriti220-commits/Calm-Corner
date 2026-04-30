import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BackgroundProps {
  tone?: string;
}

const themeBank: Record<string, string> = {
  welcome:
    "radial-gradient(circle at 20% 20%, #7dd3fc 0, #0ea5e9 50%, #0369a1 100%)",
  paths:
    "radial-gradient(circle at 15% 15%, #38bdf8 0, #0284c7 50%, #1e40af 100%)",
  question:
    "radial-gradient(circle at 25% 25%, #7dd3fc 0, #0ea5e9 50%, #1e3a8a 100%)",
  review:
    "radial-gradient(circle at 20% 80%, #7dd3fc 0, #38bdf8 50%, #1e40af 100%)",
  result:
    "radial-gradient(circle at 10% 10%, #0ea5e9 0, #0284c7 50%, #164e63 100%)",
  calm:
    "radial-gradient(circle at 30% 30%, #38bdf8 0, #0ea5e9 60%, #1e3a8a 100%)",
  "activity-breathing":
    "radial-gradient(circle at 50% 50%, #7dd3fc 0, #0284c7 60%, #172554 100%)",
  "activity-quiz":
    "radial-gradient(circle at 15% 85%, #38bdf8 0, #38bdf8 60%, #1e3a8a 100%)",
  "activity-jokes":
    "radial-gradient(circle at 80% 20%, #38bdf8 0, #0ea5e9 60%, #1e40af 100%)",
  "activity-story":
    "radial-gradient(circle at 50% 10%, #7dd3fc 0, #0ea5e9 60%, #1e3a8a 100%)",
  "activity-bubbles":
    "radial-gradient(circle at 50% 50%, #38bdf8 0, #0ea5e9 60%, #1e3a8a 100%)",
  "activity-colors":
    "radial-gradient(circle at 10% 50%, #7dd3fc 0, #0ea5e9 60%, #1e3a8a 100%)",
  support:
    "radial-gradient(circle at 20% 20%, #38bdf8 0, #0ea5e9 60%, #1e40af 100%)",
  end:
    "radial-gradient(circle at 50% 10%, #38bdf8 0, #0284c7 60%, #1e3a8a 100%)"
};

export const Background: React.FC<BackgroundProps> = ({ tone = 'welcome' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: any[] = [];
    const count = 52;

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          radius: Math.random() * 1.5 + 0.2, // Smaller "dust" particles
          speedY: Math.random() * 0.15 + 0.05,
          speedX: (Math.random() - 0.5) * 0.1,
          alpha: Math.random() * 0.3 + 0.05,
          oscillation: Math.random() * Math.PI,
          oscillationSpeed: Math.random() * 0.02 + 0.01
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((p) => {
        p.oscillation += p.oscillationSpeed;
        const currentSpeedX = p.speedX + Math.sin(p.oscillation) * 0.2;
        
        p.x += currentSpeedX;
        p.y += p.speedY;

        if (p.y > window.innerHeight + 20) {
          p.y = -20;
          p.x = Math.random() * window.innerWidth;
        }
        if (p.x < -20) p.x = window.innerWidth + 20;
        if (p.x > window.innerWidth + 20) p.x = -20;

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * (0.8 + Math.sin(p.oscillation) * 0.2)})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Add subtle glow to dust
        if (p.alpha > 0.2) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = "white";
        } else {
          ctx.shadowBlur = 0;
        }
      });
      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener('resize', () => {
      resize();
      init();
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      <AnimatePresence mode="wait">
        <motion.div
          key={tone}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.25, ease: "easeInOut" }}
          style={{ background: themeBank[tone] || themeBank.welcome }}
          className="absolute inset-0 bg-cover bg-center"
        />
      </AnimatePresence>
      <canvas ref={canvasRef} id="particleCanvas" className="absolute inset-0" />
      <div className="absolute inset-0 bg-aurora mix-blend-screen opacity-50" />
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grain" />
    </div>
  );
};
