import { Command, useCommandState } from "cmdk";
import { useComboboxContext } from "~/components/form-controls/combobox/combobox-provider";
import { XMarkIcon } from "@heroicons/react/24/outline";

const ComboboxEmpty = () => {
    const { loading } = useComboboxContext();
    const hasNoSearchResults = useCommandState(
        (state) => state.filtered.count === 0
    );

    if (loading && hasNoSearchResults) return null;
    return (
        <Command.Empty className={"center flex-col space-y-2 py-5"}>
            <XMarkIcon className={"text-dark-green size-8"} />
            <p className={"text-dark-green text-center text-sm"}>
                No record matching your search query
            </p>
        </Command.Empty>
    );
};
export default ComboboxEmpty;
