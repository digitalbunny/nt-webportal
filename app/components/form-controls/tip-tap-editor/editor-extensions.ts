import { Color } from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import ListItem from "@tiptap/extension-list-item";
import StarterKit from "@tiptap/starter-kit";
import { TextAlign } from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { Youtube } from "@tiptap/extension-youtube";

export const editorExtensions = [
    Color.configure({ types: [TextStyle.name, ListItem.name] }),
    TextStyle,
    Youtube.configure({
        nocookie: true,
    }),
    Underline,
    Image,
    Link.configure({
        autolink: true,
        defaultProtocol: "https",
        openOnClick: false,
    }),
    TextAlign.configure({
        types: ["heading", "paragraph"],
    }),
    StarterKit.configure({
        bulletList: {
            keepAttributes: false,
            keepMarks: true,
        },
        orderedList: {
            keepAttributes: false,
            keepMarks: true,
        },
    }),
];
