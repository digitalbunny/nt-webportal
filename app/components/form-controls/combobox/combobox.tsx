import {
    type ResetTrigger,
    useComboboxOptionManagement,
} from "~/components/form-controls/combobox/combobox-option-selection-management";
import { ComboboxContext } from "~/components/form-controls/combobox/combobox-provider";
import ComboboxEmpty from "~/components/form-controls/combobox/combobox-empty";
import ComboboxFooter from "~/components/form-controls/combobox/combobox-footer";
import ComboboxHeader from "~/components/form-controls/combobox/combobox-header";
import ComboboxList from "~/components/form-controls/combobox/combobox-list";
import { ComboboxListItem } from "~/components/form-controls/combobox/combobox-list-item";
import ComboboxLoading from "~/components/form-controls/combobox/combobox-loading";
import { ComboboxPanel } from "~/components/form-controls/combobox/combobox-panel";
import Popover from "~/components/popover";
import type { ReactNode } from "react";
import type { SelectInputOptionType } from "r3-utils/zod-common";

export type ResetOn = string | number | boolean;

interface ComboboxProps<T extends SelectInputOptionType> {
    children: ReactNode;
    multiple?: boolean;
    loading?: boolean;
    defaultValue?: T[];
    onChange?: (value: T[]) => void;
    resetTrigger?: ResetTrigger;
}

export const Combobox = <T extends SelectInputOptionType>({
    children,
    onChange,
    multiple,
    defaultValue = [],
    loading,
    resetTrigger,
}: ComboboxProps<T>) => {
    const {
        close,
        handleOptionSelect,
        handleOptionsSelectionComplete,
        isOpen,
        isOptionSelected,
        removeOption,
        selectedOptions,
        setIsOpen,
    } = useComboboxOptionManagement({
        defaultValue,
        multiple,
        onChange,
        resetTrigger,
    });

    return (
        <ComboboxContext.Provider
            value={{
                close,
                defaultValue,
                handleOptionSelect,
                handleOptionsSelectionComplete,
                isOptionSelected,
                loading,
                multiple,
                removeOption,
                selectedOptions,
            }}
        >
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                {children}
            </Popover>
        </ComboboxContext.Provider>
    );
};

Combobox.Trigger = Popover.Trigger;
Combobox.Item = ComboboxListItem;
Combobox.Lists = ComboboxList;
Combobox.Panel = ComboboxPanel;
Combobox.Empty = ComboboxEmpty;
Combobox.Header = ComboboxHeader;
Combobox.Loading = ComboboxLoading;
Combobox.Footer = ComboboxFooter;
