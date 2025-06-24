import { cn } from "~/utils/cn";
import { editorExtensions } from "~/components/form-controls/tip-tap-editor/editor-extensions";
import { EditorProvider } from "@tiptap/react";
import EditorSmallMenu from "~/components/form-controls/tip-tap-editor/editor-small/editor-small-menu";
import type { FC } from "react";

export interface EditorSmallProps {
    defaultContents?: string;
    className?: string;
    onChange?: (content: string) => void;
}

export const EditorSmall: FC<EditorSmallProps> = ({
    defaultContents,
    className,
    onChange: handleContentChange,
}) => {
    return (
        <div
            className={cn(
                "no-scrollbar min-h-40 w-full overflow-y-auto rounded-lg border border-gray-200 p-0",
                className
            )}
        >
            <EditorProvider
                extensions={editorExtensions}
                slotBefore={<EditorSmallMenu />}
                content={defaultContents}
                onUpdate={({ editor }) =>
                    handleContentChange?.(editor.getHTML())
                }
                editorContainerProps={{
                    className: `p-2 [&_strong]:font-medium 
                    [&_ul]:list-disc 
                    [&_ul]:pl-4 
                    [&_ul:list-inside 
                    [&_ol]:list-decimal 
                    [&_ol]:pl-4 
                    [&_ol:list-inside 
                    [&_div:focus]:border-transparent
                    `,
                }}
            ></EditorProvider>
        </div>
    );
};
