import React from 'react';

interface ControlsProps {
    isPlaying: boolean;
    onPlayPause: () => void;
    onRestart: () => void;
    wpm: number;
    setWpm: (wpm: number) => void;
    progress: number;
    onSeek: (value: number) => void;
    onBack: () => void;
}

const Controls: React.FC<ControlsProps> = ({
    isPlaying,
    onPlayPause,
    onRestart,
    wpm,
    setWpm,
    progress,
    onSeek,
    onBack
}) => {
    return (
        <div className="controls-container">
            <div className="progress-control">
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(e) => onSeek(Number(e.target.value))}
                    className="progress-bar"
                />
            </div>

            <div className="main-controls">
                <button onClick={onBack} className="secondary-button" title="Back to Edit">
                    Edit
                </button>
                <div className="playback-group">
                    <button onClick={onRestart} className="icon-button" title="Restart">
                        <svg viewBox="0 0 24 24" fill="currentColor" height="24" width="24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" /></svg>
                    </button>
                    <button onClick={onPlayPause} className="play-button" title={isPlaying ? "Pause" : "Play"}>
                        {isPlaying ? (
                            <svg viewBox="0 0 24 24" fill="currentColor" height="32" width="32"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="currentColor" height="32" width="32"><path d="M8 5v14l11-7z" /></svg>
                        )}
                    </button>
                </div>

                <div className="speed-group">
                    <div className="wpm-controls">
                        <button
                            className="secondary-button wpm-btn"
                            onClick={() => setWpm(Math.max(100, wpm - 10))}
                            title="Decrease WPM by 10"
                        >
                            -
                        </button>
                        <span className="speed-label">{wpm} <small>WPM</small></span>
                        <button
                            className="secondary-button wpm-btn"
                            onClick={() => setWpm(Math.min(1000, wpm + 10))}
                            title="Increase WPM by 10"
                        >
                            +
                        </button>
                    </div>
                    <input
                        type="range"
                        min="100"
                        max="1000"
                        step="10"
                        value={wpm}
                        onChange={(e) => setWpm(Number(e.target.value))}
                        className="speed-slider"
                    />
                </div>
            </div>
        </div>
    );
};

export default Controls;
