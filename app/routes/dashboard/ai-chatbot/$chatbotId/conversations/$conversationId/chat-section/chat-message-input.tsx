import { RingSpinnerIcon, SendMessageIcon } from "~/components/icons";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { cn } from "~/utils/cn";
import { FaceSmileIcon } from "@heroicons/react/24/outline";
import { useForm } from "react-hook-form";

const ChatbotInput = () => {
    const { register, handleSubmit } = useForm<{ message: string }>();
    const { isSubmitting } = useNavigationState();

    const submit = useSubmitData();

    const onSubmit = async (formValues: { message: string }) => {
        await submit(formValues, { method: "POST" });
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(onSubmit)();
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={
                "mx-4 mb-4 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2"
            }
        >
            <div className={"mb-4 flex items-center justify-between gap-2"}>
                <textarea
                    {...register("message")}
                    onKeyDown={handleKeyPress}
                    placeholder={"Chat with our virtual assistant..."}
                    className={cn(
                        "placeholder:text-fade text-muted flex-1 resize-none text-sm ring-0",
                        "border-none p-0 focus:border-none focus:outline-none"
                    )}
                />
                <button
                    type={"submit"}
                    className={
                        "bg-secondary-500 cursor-pointer rounded-full p-2 hover:opacity-60"
                    }
                >
                    {isSubmitting ? (
                        <RingSpinnerIcon className={"size-4 text-white"} />
                    ) : (
                        <SendMessageIcon className={"text-white"} />
                    )}
                </button>
            </div>
            <div className={"flex items-center gap-2"}>
                <div className={"rounded-lg border border-gray-200 p-1"}>
                    <FaceSmileIcon className={"size-4 text-gray-500"} />
                </div>
            </div>
        </form>
    );
};

export default ChatbotInput;
