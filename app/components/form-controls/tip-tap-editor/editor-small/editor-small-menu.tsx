import {
    BoldIcon,
    ItalicIcon,
    LinkIcon,
    OrderedListIcon,
    UnderlineIcon,
    UnorderedListIcon,
} from "~/components/form-controls/tip-tap-editor/editor-icons";
import { cn } from "~/utils/cn";
import IconButton from "~/components/buttons/icon-button";
import { useCurrentEditor } from "@tiptap/react";

const EditorSmallMenu = () => {
    const { editor } = useCurrentEditor();

    if (!editor) {
        return null;
    }

    const textFormattingGroup = [
        {
            Icon: <BoldIcon className="size-4" />,
            className: cn({
                "bg-black/10": editor.isActive("bold"),
            }),
            onClick: () => editor.chain().focus().toggleBold().run(),
        },
        {
            Icon: <ItalicIcon className="size-4" />,
            className: cn({
                "bg-black/10": editor.isActive("italic"),
            }),
            onClick: () => editor.chain().focus().toggleItalic().run(),
        },

        {
            Icon: <UnderlineIcon className="size-4" />,
            className: cn({
                "bg-black/10": editor.isActive("underline"),
            }),
            onClick: () => editor.chain().focus().toggleUnderline().run(),
        },
        {
            Icon: <UnorderedListIcon className="size-4" />,
            className: cn({
                "bg-black/10": editor.isActive("bulletList"),
            }),
            onClick: () => editor.chain().focus().toggleBulletList().run(),
        },
        {
            Icon: <OrderedListIcon className="size-4" />,
            className: cn({
                "bg-black/10": editor.isActive("orderedList"),
            }),
            onClick: () => editor.chain().focus().toggleOrderedList().run(),
        },
        {
            Icon: <LinkIcon className="size-4" />,
            className: cn({
                "bg-black/10": editor.isActive("link"),
            }),
            onClick: () =>
                editor.chain().focus().toggleLink({ href: "" }).run(),
        },
    ];

    return (
        <div
            className={
                "sticky top-0 z-10 flex items-center gap-2 bg-white px-2"
            }
        >
            {textFormattingGroup.map((menu, index) => (
                <IconButton
                    key={index}
                    icon={menu.Icon}
                    onClick={menu.onClick}
                    className={cn(
                        "rounded-md border-none text-gray-600",
                        menu.className
                    )}
                />
            ))}
        </div>
    );
};
export default EditorSmallMenu;
