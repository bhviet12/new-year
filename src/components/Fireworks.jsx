import { useEffect, useRef } from 'react';

// Particle class - moved outside component
class Particle {
  constructor(x, y, color, ctx) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.ctx = ctx;
    this.velocity = {
      x: (Math.random() - 0.5) * 8,
      y: (Math.random() - 0.5) * 8,
    };
    this.alpha = 1;
    this.decay = 0.015;
    this.gravity = 0.1;
    this.size = Math.random() * 3 + 2;
  }

  update() {
    this.velocity.y += this.gravity;
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.alpha -= this.decay;
  }

  draw() {
    this.ctx.save();
    this.ctx.globalAlpha = this.alpha;
    this.ctx.fillStyle = this.color;
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }
}

// Firework class - moved outside component
class Firework {
  constructor(x, y, canvasHeight, tetColors, particles, ctx) {
    this.x = x;
    this.y = canvasHeight;
    this.targetY = y;
    this.velocity = (canvasHeight - y) / 60;
    this.exploded = false;
    this.color = tetColors[Math.floor(Math.random() * tetColors.length)];
    this.particles = particles;
    this.ctx = ctx;
  }

  update() {
    if (!this.exploded) {
      this.y -= this.velocity;
      if (this.y <= this.targetY) {
        this.explode();
      }
    }
  }

  explode() {
    this.exploded = true;
    const particleCount = 80 + Math.random() * 40;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push(new Particle(this.x, this.y, this.color, this.ctx));
    }
  }

  draw() {
    if (!this.exploded) {
      this.ctx.fillStyle = this.color;
      this.ctx.beginPath();
      this.ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }
}

function Fireworks({ onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const fireworks = [];

    // Tết colors - red, gold, yellow
    const tetColors = [
      '#dc2626', // red
      '#fbbf24', // yellow
      '#facc15', // gold
      '#f59e0b', // amber
      '#ef4444', // bright red
      '#fde047', // bright yellow
    ];

    let animationId;
    let frameCount = 0;
    const duration = 10 * 60; // 10 seconds at 60fps

    function animate() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Launch new fireworks
      if (frameCount % 20 === 0) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.5;
        fireworks.push(new Firework(x, y, canvas.height, tetColors, particles, ctx));
      }

      // Update and draw fireworks
      fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();
        if (firework.exploded) {
          fireworks.splice(index, 1);
        }
      });

      // Update and draw particles
      particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        if (particle.alpha <= 0) {
          particles.splice(index, 1);
        }
      });

      frameCount++;

      if (frameCount >= duration) {
        // Complete immediately after 10 seconds
        onComplete();
      } else {
        animationId = requestAnimationFrame(animate);
      }
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [onComplete]);

  return (
    <div className="w-full h-screen bg-black relative">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />

      {/* Tết decorations overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl animate-pulse">🏮</div>
        <div className="absolute top-10 right-10 text-6xl animate-pulse">🏮</div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="text-6xl font-bold text-yellow-400 mb-4 animate-pulse"
            style={{ textShadow: '0 0 20px rgba(250, 204, 21, 0.8)' }}>
            Xuân Bính Ngọ 2026
          </div>
          <div className="text-3xl text-red-400"
            style={{ textShadow: '0 0 10px rgba(248, 113, 113, 0.8)' }}>
            Vạn Sự Như Ý - An Khang Thịnh Vượng
          </div>
        </div>
      </div>
    </div>
  );
}

export default Fireworks;
