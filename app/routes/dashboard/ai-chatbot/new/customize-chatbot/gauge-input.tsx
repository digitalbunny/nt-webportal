import React from "react";

interface GaugeSelectProps {
    value?: number;
    onChange: (value: number) => void;
    disabled?: boolean;
}

const values = Array.from({ length: 9 }, (_, i) => +(0.1 * (i + 1)).toFixed(1));

export const GaugeSelect: React.FC<GaugeSelectProps> = ({
    value,
    onChange,
    disabled = false,
}) => {
    const handleSelect = (val: number) => {
        if (disabled) return;
        onChange(val);
    };

    return (
        <div className="bg-primary-50 relative flex flex-col items-center justify-center rounded-full px-4 py-2">
            <div className="flex w-full items-center justify-center gap-6">
                <div className="text-xs font-medium text-gray-700">Precise</div>
                <div className="relative flex w-[300px] items-center justify-center">
                    <div className="absolute h-[1px] w-full bg-gray-300"></div>
                    <div className="relative z-10 flex w-full items-center justify-between">
                        {values.map((val) => (
                            <button
                                key={val}
                                type="button"
                                onClick={() => handleSelect(val)}
                                disabled={disabled}
                                className={`flex h-4 w-4 items-center justify-center rounded-full ${val === value ? "bg-green-500" : "bg-gray-300 hover:bg-gray-400"} ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} transition-all duration-200 ease-in-out`}
                            />
                        ))}
                    </div>
                </div>
                <div className="text-xs font-medium text-gray-700">
                    Creative
                </div>
            </div>
        </div>
    );
};
