import { useState, useMemo } from 'react';
import InputArea from './components/InputArea';
import VideoReader from './components/VideoReader';
import Controls from './components/Controls';
import './index.css';

import { processText } from './utils/textProcessor';

function App() {
  const [text, setText] = useState('');
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wpm, setWpm] = useState(300);
  const [currentIndex, setCurrentIndex] = useState(0);

  const words = useMemo(() => {
    return processText(text);
  }, [text]);

  const handleStart = () => {
    if (words.length > 0) {
      setIsReaderOpen(true);
      setCurrentIndex(0);
      setIsPlaying(true);
    }
  };

  const handleBack = () => {
    setIsPlaying(false);
    setIsReaderOpen(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const handleSeek = (value: number) => {
    const newIndex = Math.floor((value / 100) * (words.length - 1));
    setCurrentIndex(newIndex);
  };

  const handleComplete = () => {
    setIsPlaying(false);
  };

  const progress = words.length > 0 ? (currentIndex / (words.length - 1)) * 100 : 0;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>SpeedReader</h1>
      </header>
      <main className="main-content">
        {!isReaderOpen ? (
          <>
            <div className="app-description">
              <p>
                <strong>RSVP</strong> (Rapid Serial Visual Presentation) allows you to read faster by displaying words one at a time at a fixed speed, reducing eye movement.
              </p>
              <p>
                Supported formats: <strong>Plain Text</strong> and <strong>Markdown</strong> (e.g., **bold**, *italics*).
              </p>
            </div>
            <InputArea text={text} setText={setText} onStart={handleStart} />
          </>
        ) : (
          <div className="reader-view">
            <VideoReader
              words={words}
              isPlaying={isPlaying}
              wpm={wpm}
              onComplete={handleComplete}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
            />
            <Controls
              isPlaying={isPlaying}
              onPlayPause={() => setIsPlaying(!isPlaying)}
              onRestart={handleRestart}
              wpm={wpm}
              setWpm={setWpm}
              progress={progress}
              onSeek={handleSeek}
              onBack={handleBack}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
