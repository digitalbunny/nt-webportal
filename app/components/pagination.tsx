import { ArrowLeftIcon, ArrowRightIcon } from "~/components/icons";
import { useEffect, useMemo, useState } from "react";
import BasicButton from "~/components/buttons/basic-button";
import Hide from "~/components/hide";
import { twMerge } from "tailwind-merge";
import { useSearchParamsState } from "r3-utils/hooks";

export type PaginationProps = {
    className?: string;
    totalPages: number;
    currentPage: number;
    displaySize?: number;
    onPageChange?: (page: number) => void;
};

const Pagination = (props: PaginationProps) => {
    const [internalPage, setInternalPage] = useState<number>(1);
    const [searchParams, setSearchParams] = useSearchParamsState<{
        page: string;
    }>();

    // Use external currentPage if provided, otherwise use internal state or URL param
    const currentPage = useMemo(() => {
        if (props.onPageChange) return internalPage;
        return Number(searchParams.page ?? 1);
    }, [internalPage, searchParams, props.onPageChange]);

    const displaySize = props.displaySize ?? 10;

    const [pageRange, setPageRange] = useState<number[]>([]);

    const pageGenerator = (): number[] => {
        return [...Array(props.totalPages)].map((_, i) => i + 1);
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < props.totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const onPageChange = (page: number) => {
        if (props.onPageChange) {
            setInternalPage(page);
            props.onPageChange(page);
        } else {
            setSearchParams({ page: String(page) });
        }
    };

    const getWindow = () => {
        const index = pageRange.indexOf(currentPage);
        const halfWindow = Math.floor(displaySize / 2);

        // Calculate the start and end indices of the window
        let start = Math.max(0, index - halfWindow);
        const end = Math.min(pageRange.length, start + displaySize);

        // Adjust the start if the end index exceeds the array length
        if (end - start < displaySize) {
            start = Math.max(0, end - displaySize);
        }

        return pageRange.slice(start, end);
    };

    useEffect(() => {
        setPageRange(pageGenerator());
    }, [props.totalPages, currentPage]);

    return (
        <Hide condition={props.totalPages <= 1}>
            <div
                className={twMerge(
                    "flex items-center justify-center",
                    props.className
                )}
            >
                <div className={"flex rounded-4xl border border-gray-200"}>
                    <BasicButton
                        intent="primary"
                        disabled={currentPage <= 1}
                        onClick={handlePreviousPage}
                        leftIcon={
                            <ArrowLeftIcon className="size-4" strokeWidth={2} />
                        }
                        className={twMerge(
                            "border-0 bg-transparent py-3 pl-4 !text-xs text-gray-600 hover:bg-transparent",
                            currentPage <= 1
                                ? "cursor-not-allowed text-gray-400 active:ring-0"
                                : "text-primary-800"
                        )}
                    >
                        Back
                    </BasicButton>

                    <div className="flex">
                        {getWindow().map((el) => (
                            <BasicButton
                                type="button"
                                intent="ghost"
                                className={twMerge(
                                    "rounded-none border-0 border-r border-gray-200 !text-xs hover:bg-transparent",
                                    currentPage == el
                                        ? "bg-primary-100 text-secondary-600"
                                        : "bg-transparent"
                                )}
                                onClick={() => onPageChange(el)}
                                key={el}
                            >
                                {el}
                            </BasicButton>
                        ))}
                    </div>

                    <BasicButton
                        intent="primary"
                        disabled={currentPage >= props.totalPages}
                        onClick={handleNextPage}
                        rightIcon={
                            <ArrowRightIcon
                                className="size-4"
                                strokeWidth={2}
                            />
                        }
                        className={twMerge(
                            "border-0 bg-transparent py-3 pr-4 !text-xs text-gray-600 hover:bg-transparent",
                            currentPage >= props.totalPages
                                ? "cursor-not-allowed text-gray-400"
                                : "text-primary-800"
                        )}
                    >
                        Next
                    </BasicButton>
                </div>
            </div>
        </Hide>
    );
};

export default Pagination;
