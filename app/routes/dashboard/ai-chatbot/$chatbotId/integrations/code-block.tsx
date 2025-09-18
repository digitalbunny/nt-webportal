import { type FC, useState } from "react";
import IntegrationTooltip, {
    type IntegrationToolTipProps,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/integrations/integration-tooltip";
import Hide from "~/components/hide";
import IconButton from "~/components/buttons/icon-button";
import { Square2StackIcon } from "@heroicons/react/24/outline";

interface CodeBlockProps {
    code: string;
    language?: string;
    toolTip?: IntegrationToolTipProps;
}

const CodeBlock: FC<CodeBlockProps> = ({ code, toolTip }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy: ", err);
        }
    };

    return (
        <div className={"h-fit w-96 rounded-2xl bg-zinc-100 p-2"}>
            <div
                className={
                    "flex items-center justify-between text-xs font-light"
                }
            >
                <p>Copy and paste this script into your head tag:</p>
                <div className={"center"}>
                    <IconButton
                        title={"Copy"}
                        icon={<Square2StackIcon className={"size-4"} />}
                        onClick={handleCopy}
                    />
                    <Hide condition={!toolTip}>
                        <IntegrationTooltip {...toolTip!} />
                    </Hide>
                </div>
            </div>
            <p
                className={
                    "flex-1 overflow-hidden rounded-md bg-[#ffffff] p-2 text-xs text-wrap break-all"
                }
            >
                {code}
            </p>
            {copied && (
                <p className="absolute -top-4 right-2 text-xs">Copied!</p>
            )}
        </div>
    );
};

export default CodeBlock;
