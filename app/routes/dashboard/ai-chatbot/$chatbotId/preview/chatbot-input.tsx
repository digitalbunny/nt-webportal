import { RingSpinnerIcon, SendMessageIcon } from "~/components/icons";
import { cn } from "~/utils/cn";
//import { FaceSmileIcon } from "@heroicons/react/24/outline";
import type { FC } from "react";
import { getContrastingTextColor } from "~/utils/color-util";
import { useFormContext } from "react-hook-form";
import { useNavigationState } from "r3-utils/hooks";
import { usePreviewContext } from "~/routes/dashboard/ai-chatbot/$chatbotId/preview/preview-context";

const ChatbotInput: FC<{
    onSubmit: (formValues: { message: string }) => void;
}> = ({ onSubmit }) => {
    const { isSubmitting } = useNavigationState();
    const { customThemes } = usePreviewContext();
    const { brandColor } = customThemes;
    const { register, handleSubmit } = useFormContext<{ message: string }>();

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(onSubmit)();
        }
    };

    return (
        <div
            className={"border-outline mb-4 w-full rounded-xl border px-3 py-2"}
        >
            <div className={"mb-8 flex items-center justify-between gap-2"}>
                <textarea
                    {...register("message")}
                    onKeyDown={handleKeyPress}
                    placeholder={"Chat with our virtual assistant..."}
                    className={cn(
                        "placeholder:text-fade text-muted flex-1 resize-none border-none text-sm",
                        "p-0 focus:border-none focus:ring-0 focus:outline-none"
                    )}
                />
                <button
                    type={"submit"}
                    style={{
                        backgroundColor: brandColor,
                        color: getContrastingTextColor(brandColor!),
                    }}
                    className={
                        "cursor-pointer rounded-full p-2 hover:opacity-60"
                    }
                >
                    {isSubmitting ? (
                        <RingSpinnerIcon className={"size-4"} />
                    ) : (
                        <SendMessageIcon />
                    )}
                </button>
            </div>
            <div className={"flex items-center gap-2"}>
                {/*<div className={"rounded-lg border border-gray-200 p-1"}>*/}
                {/*    <FaceSmileIcon className={"size-4 text-gray-500"} />*/}
                {/*</div>*/}
            </div>
        </div>
    );
};

export default ChatbotInput;
