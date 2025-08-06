import React, { useState } from "react";
import IconButton from "~/components/buttons/icon-button";
import { Square2StackIcon } from "@heroicons/react/24/outline";

const CodeBlock = ({ code }: { code: string; language?: string }) => {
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
        <div
            className={
                "relative w-96 overflow-hidden rounded-2xl bg-zinc-100 p-2"
            }
        >
            <div
                className={
                    "flex items-center justify-between text-xs font-light"
                }
            >
                <div>Copy and paste this script into your head tag:</div>
                <IconButton
                    icon={<Square2StackIcon className={"size-4"} />}
                    onClick={handleCopy}
                />
            </div>
            <div
                className={
                    "flex-1 overflow-hidden rounded-md bg-[#ffffff] p-2 text-xs text-wrap break-all"
                }
            >
                {code}
            </div>
            {copied && (
                <div className="absolute -top-4 right-2 text-xs">Copied!</div>
            )}
        </div>
    );
};

export default CodeBlock;
