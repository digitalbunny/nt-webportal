import React, { useEffect, useState } from "react";

interface ProgressBarProps {
    progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    const [animatedProgress, setAnimatedProgress] = useState<number>(0);

    useEffect(() => {
        // Set a duration for the animation. You can adjust this value (in milliseconds)
        // to control how fast the progress bar animates.
        const animationDuration = 300; // milliseconds
        const frames = 60; // Number of frames for the animation
        const intervalTime = animationDuration / frames;
        const increment = (progress - animatedProgress) / frames;

        let currentFrame = 0;
        const timer = setInterval(() => {
            setAnimatedProgress((prev) => {
                currentFrame++;
                const newProgress = prev + increment;
                if (currentFrame >= frames) {
                    clearInterval(timer);
                    return progress; // Ensure it reaches the exact target
                }
                return newProgress;
            });
        }, intervalTime);

        return () => clearInterval(timer);
    }, [progress, animatedProgress]); // Include animatedProgress in dependency array for accurate increment calculation

    return (
        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
            <div
                className="from-secondary-800 to-secondary-400 h-3 rounded-full bg-gradient-to-r transition-all duration-300 ease-out"
                style={{
                    width: `${animatedProgress}%`,
                }}
            ></div>
        </div>
    );
};

export default ProgressBar;
