import { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function VideoLetter() {
  // eslint-disable-next-line no-unused-vars
  const [showLetter, setShowLetter] = useState(false);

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

  return (
    <div className="w-full h-screen bg-gradient-to-br from-red-900 via-yellow-900 to-red-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-20">
        {/* Mai flowers pattern */}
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

      <div className="relative z-20 w-full h-full flex items-center justify-center p-8">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video Section */}
          <motion.div
            className="bg-gradient-to-br from-red-800 to-red-900 rounded-3xl p-8 shadow-2xl border-4 border-yellow-500"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-yellow-300 mb-6 text-center"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              Lời Chúc Tết
            </h2>

            {/* Video placeholder - user will add their video */}
            <div className="relative bg-black rounded-2xl overflow-hidden aspect-video border-4 border-yellow-400">
              <div className="absolute inset-0 flex items-center justify-center text-white">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎬</div>
                  <p className="text-xl">Thêm video của bạn vào đây</p>
                  <p className="text-sm mt-2 opacity-70">
                    (Đặt file video vào /public/tet-video.mp4)
                  </p>
                </div>
              </div>
              {/* Uncomment when video is added */}
              {/* <video
                className="w-full h-full object-cover"
                controls
                autoPlay
                loop
              >
                <source src="/tet-video.mp4" type="video/mp4" />
              </video> */}
            </div>
          </motion.div>

          {/* Letter Section */}
          <motion.div
            className="relative"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-gradient-to-br from-yellow-100 via-red-50 to-yellow-50 rounded-3xl p-8 shadow-2xl border-4 border-red-600 min-h-[500px] relative"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 80%, rgba(220, 38, 38, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 80% 20%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)
                `,
              }}>

              {/* Decorative corners */}
              <div className="absolute top-4 left-4 text-3xl">🌺</div>
              <div className="absolute top-4 right-4 text-3xl">🌺</div>
              <div className="absolute bottom-4 left-4 text-3xl">🎋</div>
              <div className="absolute bottom-4 right-4 text-3xl">🎋</div>

              {/* Letter header */}
              <div className="text-center mb-6">
                <h2 className="text-5xl font-bold text-red-700 mb-2"
                  style={{
                    fontFamily: 'serif',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                  }}>
                  Thư Chúc Tết
                </h2>
                <div className="text-2xl text-red-600">🧧 Xuân Bính Ngọ 2026 🧧</div>
              </div>

              {/* Letter content - user will add their text */}
              <div className="mt-8 space-y-4 text-gray-800">
                <p className="text-lg leading-relaxed text-center italic text-red-900">
                  Kính chúc quý vị và gia đình,
                </p>

                <div className="bg-white bg-opacity-60 rounded-2xl p-6 min-h-[200px] border-2 border-red-300">
                  <p className="text-base leading-relaxed text-gray-700 text-center">
                    {/* User adds their letter content here */}
                    <span className="block mb-4">✨ Thêm lời chúc của bạn vào đây ✨</span>
                    <span className="block text-sm opacity-70">
                      (Chỉnh sửa file VideoLetter.jsx để thêm nội dung thư)
                    </span>
                  </p>
                </div>

                <p className="text-lg text-right font-semibold text-red-900 mt-6">
                  Chúc mừng năm mới! 🎊
                </p>
              </div>
            </div>
          </motion.div>
        </div>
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

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-8 gap-8">
        <div className="text-5xl">🧧</div>
        <div className="text-5xl">🍊</div>
        <div className="text-5xl">🧧</div>
      </div>
    </div>
  );
}

export default VideoLetter;
