import { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

function Countdown({ onComplete }) {
  const [count, setCount] = useState(10);

  // Generate random positions once using useState initializer
  const [sparkles] = useState(() =>
    [...Array(30)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 2,
    }))
  );

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Delay a bit before showing fireworks
      setTimeout(() => onComplete(), 500);
    }
  }, [count, onComplete]);

  return (
    <div className="w-full h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Background lanterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-8xl">🏮</div>
        <div className="absolute top-10 right-10 text-8xl">🏮</div>
        <div className="absolute bottom-10 left-10 text-8xl">🏮</div>
        <div className="absolute bottom-10 right-10 text-8xl">🏮</div>
      </div>

      {/* Countdown number */}
      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.div
            key={count}
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 180, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center"
          >
            <div
              className="text-[20rem] font-bold text-yellow-400"
              style={{
                textShadow: '0 0 40px rgba(250, 204, 21, 0.8), 0 0 80px rgba(250, 204, 21, 0.5)',
                WebkitTextStroke: '4px #dc2626',
              }}
            >
              {count}
            </div>
            <motion.div
              className="text-4xl text-white mt-8"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="happy-new-year"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="text-8xl font-bold text-yellow-400 mb-4"
              style={{ textShadow: '0 0 40px rgba(250, 204, 21, 0.8)' }}>
              🎊 Chúc Mừng Năm Mới! 🎊
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sparkles animation */}
      <div className="absolute inset-0 pointer-events-none">
        {sparkles.map((sparkle, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 360],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: sparkle.delay,
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Countdown;
