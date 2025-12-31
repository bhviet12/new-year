import { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function Video({ onComplete }) {
  // Generate random positions once using useState initializer
  const [flowers] = useState(() =>
    [...Array(15)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
    }))
  );

  const [particles] = useState(() =>
    [...Array(30)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 3,
    }))
  );

  useEffect(() => {
    // Tự động chuyển sau 30 giây (hoặc khi video kết thúc)
    const timer = setTimeout(() => {
      onComplete();
    }, 30000); // 30 giây

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-red-900 via-yellow-900 to-red-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        {flowers.map((flower, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl"
            style={{
              left: `${flower.left}%`,
              top: `${flower.top}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: flower.duration,
              repeat: Infinity,
              delay: flower.delay,
            }}
          >
            🌸
          </motion.div>
        ))}
      </div>

      {/* Lanterns */}
      <div className="absolute top-0 left-0 right-0 flex justify-around p-8 z-10">
        <motion.div
          className="text-7xl"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🏮
        </motion.div>
        <motion.div
          className="text-7xl"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          🏮
        </motion.div>
        <motion.div
          className="text-7xl"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          🏮
        </motion.div>
      </div>

      {/* Video Section */}
      <div className="relative z-20 w-full h-full flex items-center justify-center p-4">
        <motion.div
          className="w-full bg-gradient-to-br from-red-800 to-red-900 rounded-3xl p-4 shadow-2xl border-4 border-yellow-500"
          style={{ maxWidth: '584px' }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-yellow-300 mb-4 text-center"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Lời Chúc Tết
          </h2>

          {/* Video container */}
          <div className="relative bg-black rounded-2xl overflow-hidden aspect-video border-4 border-yellow-400 shadow-2xl">
            <video
              className="w-full h-full object-contain"
              controls
              autoPlay
              onEnded={onComplete}
            >
              <source src="/recap2025.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Skip button */}
          <motion.button
            onClick={onComplete}
            className="mt-6 mx-auto block px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-red-900 font-bold rounded-full shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tiếp theo →
          </motion.button>
        </motion.div>
      </div>

      {/* Golden particles effect */}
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
              y: [0, -50, 0],
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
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

export default Video;
