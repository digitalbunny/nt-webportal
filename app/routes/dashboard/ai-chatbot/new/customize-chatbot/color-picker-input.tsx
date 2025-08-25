import {
    forwardRef,
    type ForwardRefRenderFunction,
    type InputHTMLAttributes,
    useEffect,
    useState,
} from "react";

interface ColorInputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    value?: string;
    onChange?: (value: string) => void;
    onBlur?: () => void;
    name?: string;
    error?: string;
    className?: string;
}

const ColorInput: ForwardRefRenderFunction<
    HTMLInputElement,
    ColorInputProps
> = (
    {
        value: propValue,
        onChange,
        onBlur,
        name,
        error,
        className = "",
        ...props
    },
    ref
) => {
    // Initialize internalValue with propValue if provided, otherwise with a default
    const [internalValue, setInternalValue] = useState(propValue || "#52DD69");

    // Use useEffect to keep internalValue in sync with propValue when propValue changes
    // This handles cases where the parent updates the `value` prop
    useEffect(() => {
        if (propValue !== undefined) {
            setInternalValue(propValue);
        }
    }, [propValue]);

    // Determine the effective value to display and use in the input
    // If propValue is provided, use it (controlled component).
    // Otherwise, use internalValue (uncontrolled component behavior).
    const displayValue = propValue !== undefined ? propValue : internalValue;

    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInternalValue(newValue); // Update internal state immediately
        onChange?.(newValue); // Notify parent component
    };

    return (
        <div className={`w-full ${className}`}>
            <div className="relative">
                <input
                    ref={ref}
                    type="color"
                    name={name}
                    value={displayValue}
                    onChange={handleColorChange}
                    onBlur={onBlur}
                    className="absolute right-0 h-12 w-12 cursor-pointer opacity-0"
                    {...props}
                />
                <div
                    className={`flex cursor-pointer items-center justify-between rounded-full border border-gray-200 px-4 py-3 transition-colors ${error ? "border-red-300 bg-red-50" : ""}`}
                >
                    <span className="font-medium text-gray-900">
                        {displayValue.toUpperCase()}
                    </span>
                    <div
                        className="h-6 w-6 rounded-full border border-gray-200"
                        style={{ backgroundColor: displayValue }}
                    />
                </div>
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
    );
};

const ForwardedColorInput = forwardRef(ColorInput);
ForwardedColorInput.displayName = "ColorInput";

export default ForwardedColorInput;
