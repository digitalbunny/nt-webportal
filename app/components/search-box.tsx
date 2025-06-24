import type { ChangeEvent, FC, InputHTMLAttributes } from "react";
import { RingSpinnerIcon, SearchIcon } from "~/components/icons";
import { useDebounce, useSearchParamsState } from "r3-utils/hooks";
import { useNavigation, useSubmit } from "react-router";
import { cn } from "~/utils/cn";

export interface SearchBoxProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    debounce?: number;
    className?: string;
    placeholder?: string;
    wrapperClass?: string;
    onChange?: (value: string | null) => void;
}

const SearchBox: FC<SearchBoxProps> = ({
    debounce = 300,
    className,
    placeholder,
    wrapperClass,
    onChange,
    ...rest
}) => {
    const navigation = useNavigation();
    const submit = useSubmit();

    const [searchParams] = useSearchParamsState<{ q: string; page: string }>();

    const searching =
        navigation.location &&
        new URLSearchParams(navigation.location.search).has("q");

    const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
        const isFirstSearch = searchParams.q === null;
        const { page, ...rest } = searchParams;

        const updatedParams = {
            // ℹ️ Always reset the page to 1 when searching
            ...(page && { page: 1 }),
            ...rest,
            q: e.target.value,
        };

        if (onChange) {
            return onChange(e.target.value);
        }

        return submit(updatedParams, {
            replace: !isFirstSearch,
        });
    };

    const handleChange = useDebounce<ChangeEvent<HTMLInputElement>>(
        handleOnChange,
        debounce
    );

    return (
        <div className={cn("relative w-80", wrapperClass)}>
            <input
                {...rest}
                onChange={handleChange}
                defaultValue={searchParams.q}
                className={cn(
                    "ring-none border border-gray-300 focus:border-gray-400",
                    "text-sm text-gray-800 placeholder:text-gray-500",
                    "w-full rounded-3xl py-2 pr-3 pl-10 outline-none focus:outline-none",
                    "focus:ring-secondary-500 focus:border-secondary-500",
                    className
                )}
                type="search"
                placeholder={placeholder ?? "Search here.."}
            />
            <p
                className={
                    "absolute top-0 left-0 flex h-full items-center px-3"
                }
            >
                {searching ? (
                    <RingSpinnerIcon
                        className={"size-4 animate-spin text-gray-500"}
                    />
                ) : (
                    <SearchIcon
                        strokeWidth={1.5}
                        className={"h-5 text-gray-500"}
                    />
                )}
            </p>
        </div>
    );
};
export default SearchBox;
