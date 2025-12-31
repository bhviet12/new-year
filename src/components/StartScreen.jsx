import { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function StartScreen({ onStart }) {
  // Generate random positions once using useState initializer
  const [particles] = useState(() =>
    [...Array(20)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 2 + Math.random() * 2,
      delay: Math.random() * 2,
    }))
  );

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-red-900 via-yellow-800 to-red-800 relative overflow-hidden">
      {/* Decorative elements - Tết style */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 text-6xl">🏮</div>
        <div className="absolute top-20 right-20 text-6xl">🏮</div>
        <div className="absolute bottom-20 left-20 text-6xl">🧧</div>
        <div className="absolute bottom-10 right-10 text-6xl">🧧</div>
        <div className="absolute top-1/4 left-1/4 text-5xl">🌸</div>
        <div className="absolute top-1/3 right-1/3 text-5xl">🌸</div>
        <div className="absolute bottom-1/4 right-1/4 text-5xl">🎋</div>
      </div>

      {/* Main content */}
      <div className="z-10 text-center">
        <motion.h1
          className="text-7xl font-bold text-yellow-300 mb-4 drop-shadow-2xl"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ textShadow: '4px 4px 8px rgba(0,0,0,0.5)' }}
        >
          Chúc Mừng Năm Mới 2026
        </motion.h1>

        <motion.p
          className="text-3xl text-yellow-100 mb-12"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Tết Bính Ngọ
        </motion.p>

        <motion.button
          onClick={onStart}
          className="px-16 py-6 bg-red-600 hover:bg-red-700 text-white text-3xl font-bold rounded-full shadow-2xl border-4 border-yellow-400 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
        >
          Bắt Đầu
        </motion.button>
      </div>

      {/* Animated background particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default StartScreen;
