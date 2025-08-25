import {
    type ChangeEvent,
    type KeyboardEvent,
    useEffect,
    useRef,
    useState,
} from "react";
import BasicButton from "~/components/buttons/basic-button";
import { SendMessageIcon } from "~/components/icons";
import TextInput from "~/components/form-controls/text-input";
import { XMarkIcon } from "@heroicons/react/24/outline";

export type Chip = {
    id: string;
    label: string;
};

type ChipInputProps = {
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    chipClassName?: string;
    value: string[];
    onChange: (value: string[]) => void;
};

export default function ChipInput({
    placeholder = "Add a question text...",
    disabled = false,
    className = "",
    chipClassName = "",
    value,
    onChange,
}: ChipInputProps) {
    const [internalChips, setInternalChips] = useState<Chip[]>(
        value.map((label) => ({
            id: Math.random().toString(36).substring(2, 9),
            label,
        }))
    );
    const [inputValue, setInputValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setInternalChips(
            value.map((label) => ({
                id: Math.random().toString(36).substring(2, 9),
                label,
            }))
        );
    }, [value]);

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addChip();
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const addChip = () => {
        const trimmedValue = inputValue.trim();
        if (!trimmedValue) return;

        const newChip: Chip = {
            id: Math.random().toString(36).substring(2, 9),
            label: trimmedValue,
        };

        const updatedChips = [...internalChips, newChip];
        setInternalChips(updatedChips);
        onChange(updatedChips.map((chip) => chip.label)); // Notify parent with string[]
        setInputValue("");
        inputRef.current?.focus();
    };

    const removeChip = (id: string) => {
        const updatedChips = internalChips.filter((chip) => chip.id !== id);
        setInternalChips(updatedChips);
        onChange(updatedChips.map((chip) => chip.label)); // Notify parent with string[]
    };

    return (
        <div className={`w-full max-w-md ${className}`}>
            <div>
                {internalChips.map((chip) => (
                    <div
                        key={chip.id}
                        className={`mb-3 flex w-fit items-center gap-2 rounded-lg border px-2 py-1 text-sm ${chipClassName}`}
                    >
                        {chip.label}
                        <button
                            type="button"
                            onClick={() => removeChip(chip.id)}
                            disabled={disabled}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none disabled:opacity-50"
                        >
                            <XMarkIcon className="size-4" />
                        </button>
                    </div>
                ))}
            </div>
            <div className="relative">
                <TextInput
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={disabled}
                />
                <BasicButton
                    intent="ghost"
                    className="absolute top-2.5 right-4 border-none p-0"
                    type="button"
                    onClick={addChip}
                    disabled={disabled}
                >
                    <SendMessageIcon className="text-secondary-500" />
                </BasicButton>
            </div>
        </div>
    );
}
