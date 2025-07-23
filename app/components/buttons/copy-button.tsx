import React, { useState } from "react";
import Hide from "~/components/hide";
import IconButton from "~/components/buttons/icon-button";
import { Square2StackIcon } from "@heroicons/react/24/outline";

interface CopyButtonProps {
    textToCopy: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy }) => {
    const [copySuccess, setCopySuccess] = useState<string>("");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopySuccess("Copied!");
        } catch {
            setCopySuccess("Failed to copy");
        }

        setTimeout(() => setCopySuccess(""), 2000);
    };

    return (
        <div>
            <Hide condition={!!copySuccess}>
                <IconButton
                    title={"Copy Text"}
                    onClick={handleCopy}
                    className={"rounded-sm p-0.5"}
                    icon={<Square2StackIcon className="size-4 text-gray-400" />}
                />
            </Hide>

            <Hide condition={!copySuccess}>
                <span className={"text-[10px] text-gray-500"}>
                    {copySuccess}
                </span>
            </Hide>
        </div>
    );
};

export default CopyButton;
