// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function Letter() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background Image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url(/thu.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay để làm tối ảnh một chút cho text dễ đọc */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.2)' }}></div>
      </div>

      {/* Text Content ở giữa màn hình */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <motion.div
          style={{ maxWidth: '56rem', width: '100%' }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
        >
          <div
            style={{
              borderRadius: '1.5rem',
              padding: '2.5rem',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              border: '4px solid #dc2626',
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(4px)',
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <motion.h2
                style={{
                  fontSize: '3.5rem',
                  fontWeight: 'bold',
                  color: '#b91c1c',
                  marginBottom: '1rem',
                  fontFamily: 'serif',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
                }}
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                Thư Chúc Tết
              </motion.h2>
              <div style={{ fontSize: '2rem', color: '#dc2626' }}>🧧 Xuân Bính Ngọ 2026 🧧</div>
            </div>

            {/* Letter Content */}
            <motion.div
              style={{ color: '#1f2937' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p style={{ fontSize: '1.25rem', lineHeight: '1.75', textAlign: 'center', fontStyle: 'italic', color: '#7f1d1d', fontWeight: '600', marginBottom: '1.5rem' }}>
                Kính chúc quý vị và gia đình,
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1.125rem', lineHeight: '1.75' }}>
                <p>
                  Nhanh thật vậy là hết năm 2025 rồi, anh chả có gì nhiều mang tới cho em giờ công việc thì chưa ổn định chưa mang lại nhiều niềm vui cho em cả haizz tệ nhỉ em nhỉ.
                </p>
                <p>
                  Anh chúc vợ năm mới tuổi mới vững chắc trên con đường mà em chọn, anh mong năm mới anh vẫn luôn có em vẫn yêu em mãi như vậy.
                </p>
                <p>
                  Anh biết là năm nay là năm đầu 2 đứa đến với nhau nên sẽ còn nhiều sóng gió mong sao chúng ta cùng vượt qua nó.
                </p>

                <motion.p
                  style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 'bold', color: '#b91c1c', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '2px solid #fecaca' }}
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  ANH YÊU EM<br/>
                  ĐẶNG THỊ HƯƠNG TRÀ
                </motion.p>
              </div>

              <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '2px solid #fecaca', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: '600', color: '#7f1d1d' }}>
                  Chúc mừng năm mới! 🎊
                </p>
                <p style={{ fontSize: '1.25rem', color: '#991b1b', fontStyle: 'italic' }}>
                  Vạn sự như ý - An khang thịnh vượng
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Letter;
