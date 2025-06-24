import BasicButton from "~/components/buttons/basic-button";
import { cn } from "~/utils/cn";
import { useComboboxContext } from "~/components/form-controls/combobox/combobox-provider";

const ComboboxFooter = () => {
    const {
        close: closeCombobox,
        handleOptionsSelectionComplete,
        selectedOptions,
    } = useComboboxContext();

    const isDisabled = selectedOptions.length === 0;

    return (
        <footer
            className={cn(
                "sticky bottom-0 flex flex-none items-center justify-end gap-5 border-t border-gray-200 bg-white px-3 py-3"
            )}
        >
            <BasicButton
                type={"button"}
                intent="ghost"
                onClick={closeCombobox}
                className={""}
            >
                Cancel
            </BasicButton>

            <BasicButton
                type={"button"}
                intent="primary"
                disabled={isDisabled}
                onClick={handleOptionsSelectionComplete}
                className={
                    "font-medium disabled:cursor-not-allowed disabled:opacity-50"
                }
            >
                Done
            </BasicButton>
        </footer>
    );
};
export default ComboboxFooter;
