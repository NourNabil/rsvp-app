import React from 'react';

interface InputAreaProps {
    text: string;
    setText: (text: string) => void;
    onStart: () => void;
}

const InputArea: React.FC<InputAreaProps> = ({ text, setText, onStart }) => {
    return (
        <div className="input-container">
            <textarea
                className="input-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your text here to start reading..."
            />
            <button className="start-button" onClick={onStart} disabled={!text.trim()}>
                Start Reading
            </button>
        </div>
    );
};

export default InputArea;
