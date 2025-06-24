import { Command, useCommandState } from "cmdk";
import { cn } from "~/utils/cn";
import type { FC } from "react";
import { SearchIcon } from "~/components/icons";
import { useDebounce } from "r3-utils/hooks";

interface Props {
    className?: string;
    placeholder?: string;
    onSearch?: (query: string) => void;
}

const ComboboxInput: FC<Props> = ({
    className,
    onSearch,
    placeholder = "Search",
}) => {
    const hasNoSearchResults = useCommandState(
        (state) => state.filtered.count === 0
    );

    const handleValueChange = useDebounce<string>((query) => {
        // ℹ️ Proceed with the search only if there are no local search results
        if (hasNoSearchResults) onSearch?.(query);
    });

    return (
        <div className={"relative border-b border-gray-200"}>
            <Command.Input
                placeholder={placeholder}
                onValueChange={handleValueChange}
                className={cn(
                    "w-full border-0 p-2 pl-8 text-sm placeholder:text-gray-400 focus:ring-0 focus:outline-none",
                    className
                )}
            />

            <div
                className={
                    "absolute top-0 bottom-0 left-0 my-auto flex size-7 items-center pl-2"
                }
            >
                <SearchIcon className={"size-4 text-gray-500"} />
            </div>
        </div>
    );
};
export default ComboboxInput;
