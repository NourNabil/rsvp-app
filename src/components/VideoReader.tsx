import React, { useEffect, useRef } from 'react';
import type { WordItem } from '../utils/textProcessor';

interface VideoReaderProps {
    words: WordItem[];
    isPlaying: boolean;
    wpm: number;
    onComplete: () => void;
    currentIndex: number;
    setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
}

const VideoReader: React.FC<VideoReaderProps> = ({
    words,
    isPlaying,
    wpm,
    onComplete,
    currentIndex,
    setCurrentIndex,
}) => {
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (isPlaying) {
            const msPerWord = 60000 / wpm;
            intervalRef.current = setInterval(() => {
                setCurrentIndex((prevIndex) => {
                    if (prevIndex >= words.length - 1) {
                        if (intervalRef.current !== null) {
                            clearInterval(intervalRef.current);
                        }
                        onComplete();
                        return prevIndex;
                    }
                    return prevIndex + 1;
                });
            }, msPerWord);
        } else {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPlaying, wpm, words.length, onComplete, setCurrentIndex]);

    const getWordContent = (index: number) => {
        if (index < 0 || index >= words.length) return null;
        const item = words[index];
        const style: React.CSSProperties = {
            fontWeight: item.isBold ? 'bold' : 'normal',
            fontStyle: item.isItalic ? 'italic' : 'normal',
        };
        return <span style={style}>{item.text}</span>;
    };

    return (
        <div className="reader-container">
            <div className="word-wheel">
                <div className="word-row prev-row">
                    <span className="word-content prev">{getWordContent(currentIndex - 1)}</span>
                </div>
                <div className="word-row current-row">
                    <span className="word-content current">{getWordContent(currentIndex)}</span>
                </div>
                <div className="word-row next-row">
                    <span className="word-content next">{getWordContent(currentIndex + 1)}</span>
                </div>
            </div>
            <div className="guide-lines">
                <div className="line top"></div>
                <div className="line bottom"></div>
            </div>
        </div>
    );
};

export default VideoReader;
