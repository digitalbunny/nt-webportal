import { useState } from "react";

import { cn } from "~/utils";
import type { FC } from "react";

interface LocationData {
    country: string;
    percentage: number;
}

export interface VisitorLocationsProps {
    data: LocationData[];
    wrapperClassName?: string;
}

const VisitorLocations: FC<VisitorLocationsProps> = ({
    data,
    wrapperClassName,
}) => {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div
            className={cn(
                "w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6",
                wrapperClassName
            )}
        >
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex w-full items-center justify-between text-left"
            >
                <h3 className="text-lg font-semibold text-gray-900">
                    Visitor Locations
                </h3>
                <svg
                    className={cn(
                        "h-5 w-5 text-gray-600 transition-transform duration-200",
                        isExpanded ? "rotate-180" : ""
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            {isExpanded && (
                <div className="mt-4 space-y-2">
                    {data.map((location, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between rounded-lg bg-gray-100 px-4 py-3"
                        >
                            <span className="text-sm text-gray-700">
                                {location.country}
                            </span>
                            <span className="text-sm font-semibold text-gray-900">
                                {location.percentage}%
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default VisitorLocations;
