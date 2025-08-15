import { ChevronUpDownIcon, RingSpinnerIcon } from "~/components/icons";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { ComboboxInput } from "~/components/form-controls/combobox-input";
import InsureData from "~/components/insure-data";
import { useGetChatbotList } from "~/routes/dashboard/ai-chatbot/resources";

export const ChatbotSelection = () => {
    const { chatbotId } = useParams();
    const { chatbotList, isLoadingChatbots } = useGetChatbotList();

    const chatbotOptions =
        chatbotList?.data.map((chatbot) => ({
            label: chatbot.chatbotName,
            selected: chatbot.chatbotId == chatbotId,
            value: chatbot.chatbotId,
        })) || [];

    const selectedChatbot = chatbotOptions.find(
        (chatbot) => chatbot.value == chatbotId
    );

    const { control, watch } = useForm({
        defaultValues: { chatbot: [selectedChatbot] },
    });
    const navigate = useNavigate();

    watch((data, { name }) => {
        if (name === "chatbot") {
            navigate(`/dashboard/ai-chatbot/${data.chatbot?.[0]?.value}`);
        }
    });

    return (
        <InsureData
            data={chatbotList}
            loading={isLoadingChatbots}
            loadingElement={
                <div className={"items-between flex-1"}>
                    <RingSpinnerIcon className={"size-5"} />
                    <ChevronUpDownIcon className={"size-4"} />
                </div>
            }
        >
            <ComboboxInput
                control={control as unknown as Control}
                options={chatbotOptions}
                name={"chatbot"}
            />
        </InsureData>
    );
};
