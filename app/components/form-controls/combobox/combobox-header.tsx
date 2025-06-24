import ComboboxInput from "~/components/form-controls/combobox/combobox-input";
import type { FC } from "react";

interface ComboboxHeaderProps {
    onSearch?: (query: string) => void;
    searchPlaceholder?: string;
}

const ComboboxHeader: FC<ComboboxHeaderProps> = ({
    onSearch: handleSearch,
    searchPlaceholder,
}) => {
    return (
        <div className={"w-full"}>
            <ComboboxInput
                onSearch={handleSearch}
                placeholder={searchPlaceholder}
            />
        </div>
    );
};
export default ComboboxHeader;
