import React, { useEffect, useState } from "react";

interface ProgressBarProps {
    progress: number;
    duration: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, duration }) => {
    const [animatedProgress, setAnimatedProgress] = useState<number>(0);

    useEffect(() => {
        setAnimatedProgress(0);

        const interval = 10;
        const increment = progress / (duration / interval);

        const timer = setInterval(() => {
            setAnimatedProgress((prev) => {
                const newProgress = prev + increment;
                if (newProgress >= progress) {
                    clearInterval(timer);
                    return progress;
                }
                return newProgress;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [progress, duration]);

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
