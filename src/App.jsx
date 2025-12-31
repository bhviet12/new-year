import { useState, useEffect, useRef } from 'react';
import Countdown from './components/Countdown';
import Fireworks from './components/Fireworks';
import TextAnimation from './components/TextAnimation';
import Video from './components/Video';
import Letter from './components/Letter';

function App() {
  const [stage, setStage] = useState('countdown'); // countdown, fireworks, text, video, letter
  const audioRef = useRef(null);

  // Start music when fireworks begin
  useEffect(() => {
    if (audioRef.current && stage === 'fireworks') {
      audioRef.current.play().catch(err => console.log('Audio play failed:', err));
    }
  }, [stage]);

  // Control music volume based on stage
  useEffect(() => {
    if (audioRef.current) {
      if (stage === 'video') {
        // Lower volume when watching video
        audioRef.current.volume = 0.2;
      } else if (stage === 'fireworks' || stage === 'text' || stage === 'letter') {
        // Normal volume for other stages
        audioRef.current.volume = 0.7;
      }
    }
  }, [stage]);

  const handleCountdownComplete = () => {
    setStage('fireworks');
  };

  const handleFireworksComplete = () => {
    setStage('text');
  };

  const handleTextComplete = () => {
    setStage('video');
  };

  const handleVideoComplete = () => {
    setStage('letter');
  };

  return (
    <div className="w-full h-screen overflow-hidden">
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/Tết Đong Đầy.mp3"
        loop
        preload="auto"
      />

      {stage === 'countdown' && <Countdown onComplete={handleCountdownComplete} />}
      {stage === 'fireworks' && <Fireworks onComplete={handleFireworksComplete} />}
      {stage === 'text' && <TextAnimation onComplete={handleTextComplete} />}
      {stage === 'video' && <Video onComplete={handleVideoComplete} />}
      {stage === 'letter' && <Letter />}
    </div>
  );
}

export default App;
