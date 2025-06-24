import { ArrowLeftIcon, ArrowRightIcon } from "~/components/icons";
import { useEffect, useMemo, useState } from "react";
import BasicButton from "~/components/buttons/basic-button";
import Hide from "~/components/hide";
import { twMerge } from "tailwind-merge";
import { useSearchParamsState } from "r3-utils/hooks";

export type PaginationProps = {
    className?: string;
    totalCount: number;
    pageSize: number;
    displaySize?: number;
    onPageChange?: (page: number) => void;
};

const Pagination = (props: PaginationProps) => {
    const [page, setPage] = useState<number>(1);
    const [searchParams, setSearchParams] = useSearchParamsState<{
        page: string;
    }>();

    const currentPage = useMemo(() => {
        if (props.onPageChange) return page;
        return Number(searchParams.page ?? 1);
    }, [page, searchParams]);

    const displaySize = props.displaySize ?? 6;

    const [pageNumber] = useState<number>(currentPage);
    const [pageRange, setPageRange] = useState<number[]>([]);

    const pageGenerator = (): number[] => {
        const remainder = props.totalCount % props.pageSize > 0 ? 1 : 0;

        const range =
            parseInt((props.totalCount / props.pageSize).toString()) +
            remainder;

        return [...Array(range)].map((_, i) => i + 1);
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage <= props.totalCount) {
            onPageChange(currentPage + 1);
        }
    };

    const onPageChange = (page: number) => {
        if (props.onPageChange) {
            setPage(page);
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
    }, [pageNumber, props.totalCount, currentPage]);

    return (
        <Hide condition={props.totalCount < 1}>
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
                        disabled={currentPage === props.totalCount}
                        onClick={handleNextPage}
                        rightIcon={
                            <ArrowRightIcon
                                className="size-4"
                                strokeWidth={2}
                            />
                        }
                        className={twMerge(
                            "border-0 bg-transparent py-3 pr-4 !text-xs text-gray-600 hover:bg-transparent",
                            currentPage === props.totalCount &&
                                "cursor-not-allowed text-gray-400"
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
