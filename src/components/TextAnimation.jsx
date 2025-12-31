import { useState, useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

function TextAnimation({ onComplete }) {
  const text = "HAPPY NEW YEAR ANH YEU EM";
  const words = text.split(' ');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const canvasRef = useRef(null);

  // Fireworks animation effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const fireworks = [];

    const tetColors = ['#dc2626', '#fbbf24', '#facc15', '#f59e0b', '#ef4444', '#fde047'];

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

    let animationId;
    let frameCount = 0;

    function animate() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (frameCount % 20 === 0) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.5;
        fireworks.push(new Firework(x, y, canvas.height, tetColors, particles, ctx));
      }

      fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();
        if (firework.exploded) {
          fireworks.splice(index, 1);
        }
      });

      particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        if (particle.alpha <= 0) {
          particles.splice(index, 1);
        }
      });

      frameCount++;
      animationId = requestAnimationFrame(animate);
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
  }, []);

  // Text animation timing
  useEffect(() => {
    if (currentWordIndex < words.length) {
      const timer = setTimeout(() => {
        setCurrentWordIndex(currentWordIndex + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else if (!showAll) {
      const timer = setTimeout(() => {
        setShowAll(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentWordIndex, words.length, showAll, onComplete]);

  return (
    <div className="w-full h-screen bg-black relative">
      {/* Fireworks Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />

      {/* Text Animation */}
      <div className="relative z-10 w-full h-full flex items-center justify-center text-center px-8">
        <AnimatePresence mode="wait">
          {!showAll ? (
            <div className="flex flex-wrap justify-center gap-6 items-center max-w-7xl">
              {words.map((word, index) => (
                <AnimatePresence key={index}>
                  {index < currentWordIndex && (
                    <motion.div
                      initial={{
                        scale: 0,
                        rotate: -180,
                        opacity: 0,
                        y: 100
                      }}
                      animate={{
                        scale: 1,
                        rotate: 0,
                        opacity: 1,
                        y: 0
                      }}
                      exit={{
                        scale: 0.5,
                        opacity: 0.5
                      }}
                      transition={{
                        duration: 0.6,
                        type: "spring",
                        stiffness: 200,
                        damping: 15
                      }}
                      className="text-8xl md:text-9xl font-bold text-yellow-400"
                      style={{
                        textShadow: '0 0 40px rgba(250, 204, 21, 0.8), 0 0 80px rgba(239, 68, 68, 0.5)',
                        WebkitTextStroke: '2px rgba(255, 255, 255, 0.5)',
                      }}
                    >
                      {word}
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-6xl md:text-7xl lg:text-8xl font-bold text-yellow-400"
                style={{
                  textShadow: '0 0 40px rgba(250, 204, 21, 0.8), 0 0 80px rgba(239, 68, 68, 0.5)',
                  WebkitTextStroke: '2px rgba(255, 255, 255, 0.5)',
                }}
              >
                {text}
              </motion.div>

              {/* Hearts animation around complete text */}
              <div className="mt-12 flex justify-center gap-8">
                {['💕', '💖', '💗', '💝', '💞'].map((heart, i) => (
                  <motion.div
                    key={i}
                    className="text-6xl"
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    {heart}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Corner decorations */}
      <motion.div
        className="absolute top-10 left-10 text-6xl"
        animate={{
          rotate: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        🎀
      </motion.div>
      <motion.div
        className="absolute top-10 right-10 text-6xl"
        animate={{
          rotate: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 0.5,
        }}
      >
        🎀
      </motion.div>
      <motion.div
        className="absolute bottom-10 left-10 text-6xl"
        animate={{
          rotate: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 1,
        }}
      >
        💝
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-10 text-6xl"
        animate={{
          rotate: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: 1.5,
        }}
      >
        💝
      </motion.div>
    </div>
  );
}

export default TextAnimation;
