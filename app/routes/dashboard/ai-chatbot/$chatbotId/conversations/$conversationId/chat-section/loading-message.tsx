import type { FC } from "react";
import Hide from "~/components/hide";

const LoadingMessage: FC<{ loading?: boolean }> = ({ loading }) => {
    return (
        <Hide condition={!loading}>
            <div className="mb-2 flex w-fit gap-1 px-4 pt-3 pb-2">
                <span className="dot-animation bg-secondary-500" />
                <span className="dot-animation bg-secondary-500 animation-delay-200" />
                <span className="dot-animation bg-secondary-500 animation-delay-400" />
            </div>
        </Hide>
    );
};

export default LoadingMessage;
