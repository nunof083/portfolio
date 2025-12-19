import React, { useState, useEffect } from 'react';
import './Typewriter.css';

interface TypewriterProps {
    text: string | string[];
    speed?: number;
    delay?: number;
    loop?: boolean;
}

const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 100, delay = 1000, loop = false }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [textArrayIndex, setTextArrayIndex] = useState(0);

    useEffect(() => {
        const currentString = Array.isArray(text) ? text[textArrayIndex] : text;

        const handleTyping = () => {
            if (!isDeleting) {
                if (currentIndex < currentString.length) {
                    setDisplayedText((prev) => prev + currentString[currentIndex]);
                    setCurrentIndex((prev) => prev + 1);
                } else {
                    if (loop || (Array.isArray(text) && text.length > 1)) {
                        setTimeout(() => setIsDeleting(true), delay);
                    }
                }
            } else {
                if (currentIndex > 0) {
                    setDisplayedText((prev) => prev.slice(0, -1));
                    setCurrentIndex((prev) => prev - 1);
                } else {
                    setIsDeleting(false);
                    if (Array.isArray(text)) {
                        setTextArrayIndex((prev) => (prev + 1) % text.length);
                    }
                }
            }
        };

        const timeout = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);

        return () => clearTimeout(timeout);
    }, [currentIndex, isDeleting, text, speed, delay, loop, textArrayIndex]);

    return (
        <span className="typewriter">
            {displayedText}
            <span className="cursor">|</span>
        </span>
    );
};

export default Typewriter;
