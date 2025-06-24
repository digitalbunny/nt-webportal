const GridSvg = ({ className }: { className: string }) => {
    return (
        <svg
            viewBox="0 0 500 500"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <defs>
                <radialGradient
                    id="centerFade"
                    cx="50%"
                    cy="50%"
                    r="70%"
                    fx="50%"
                    fy="50%"
                >
                    <stop
                        offset="0%"
                        stopColor="currentColor"
                        stopOpacity="1"
                    />
                    <stop
                        offset="50%"
                        stopColor="currentColor"
                        stopOpacity="0.8"
                    />
                    <stop
                        offset="80%"
                        stopColor="currentColor"
                        stopOpacity="0.2"
                    />
                    <stop
                        offset="100%"
                        stopColor="currentColor"
                        stopOpacity="0"
                    />
                </radialGradient>

                <pattern
                    id="grid"
                    width="60"
                    height="60"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M 60 0 L 0 0 0 60"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                    />
                </pattern>

                <mask id="fadeMask">
                    <rect width="100%" height="100%" fill="url(#centerFade)" />
                </mask>
            </defs>

            <rect width="100%" height="100%" fill="transparent" />

            <rect
                width="100%"
                height="100%"
                fill="url(#grid)"
                mask="url(#fadeMask)"
            />
        </svg>
    );
};

export default GridSvg;
