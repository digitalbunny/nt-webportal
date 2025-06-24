import type { FC, HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

const baseClassName = `
    after:contents-['']
    after:absolute 
    after:inset-0 
    after:-translate-x-full
    after:skeleton-gradient
    after:animate-shimmer
    relative overflow-hidden
    bg-[#E7EDF0] rounded w-full py-2
`;

const SkeletonLoader: FC<HTMLAttributes<HTMLParagraphElement>> = ({
    className,
    ...rest
}) => {
    return <p {...rest} className={twMerge(baseClassName, className)} />;
};

export default SkeletonLoader;
