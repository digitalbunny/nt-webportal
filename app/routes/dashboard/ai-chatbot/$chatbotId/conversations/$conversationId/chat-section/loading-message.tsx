import type { FC } from "react";
import Hide from "~/components/hide";

const LoadingMessage: FC<{ loading?: boolean; brandColor?: string }> = ({
    loading,
    brandColor,
}) => {
    return (
        <Hide condition={!loading}>
            <div className="mb-2 flex w-fit gap-1 px-4 pt-3 pb-2">
                <span
                    style={{ backgroundColor: brandColor }}
                    className="dot-animation bg-secondary-400"
                />
                <span
                    style={{ backgroundColor: brandColor }}
                    className="dot-animation bg-secondary-400 animation-delay-200"
                />
                <span
                    style={{ backgroundColor: brandColor }}
                    className="dot-animation bg-secondary-400 animation-delay-400"
                />
            </div>
        </Hide>
    );
};

export default LoadingMessage;
