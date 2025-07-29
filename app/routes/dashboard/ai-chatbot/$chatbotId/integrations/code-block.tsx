import React, { useState } from "react";
import IconButton from "~/components/buttons/icon-button";
import { Square2StackIcon } from "@heroicons/react/24/outline";
import SyntaxHighlighter from "react-syntax-highlighter";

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
        <div className={"relative w-96 rounded-2xl bg-zinc-100 p-1"}>
            <div
                className={
                    "flex items-center justify-between px-2 text-xs font-light"
                }
            >
                <div>Copy and paste this script into your head tag:</div>
                <IconButton
                    icon={<Square2StackIcon className={"size-4"} />}
                    onClick={handleCopy}
                />
            </div>

            <SyntaxHighlighter
                customStyle={{
                    background: "#ffffff",
                    borderRadius: "0px 0px 12px 12px",
                    fontSize: 12,
                    overflow: "auto",
                    paddingBottom: 20,
                    paddingLeft: 8,
                    paddingRight: 8,
                    paddingTop: 20,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-all",
                }}
            >
                {code}
            </SyntaxHighlighter>
            {copied && (
                <div className="absolute -top-4 right-2 text-xs">Copied!</div>
            )}
        </div>
    );
};

export default CodeBlock;
