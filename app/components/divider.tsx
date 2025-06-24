import { twMerge } from "tailwind-merge";

type DividerProps = {
    axis: "x" | "y";
    className?: string;
};

const Divider = (props: DividerProps) => {
    return (
        <div
            className={twMerge(
                "rounded-md bg-gray-200",
                props.axis == "x" ? "h-px flex-1" : "h-5 w-px",
                props.className
            )}
        ></div>
    );
};

export default Divider;
