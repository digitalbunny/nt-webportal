import { ChevronUpDownIcon, RingSpinnerIcon } from "~/components/icons";
import { useNavigate, useParams } from "react-router";
import { Combobox } from "~/components/form-controls/combobox/combobox";
import ComboboxDefaultOption from "~/components/form-controls/combobox/combobox-default-option";
import InsureData from "~/components/insure-data";
import { useForm } from "react-hook-form";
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

    const { watch } = useForm({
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
            <Combobox
                defaultValue={selectedChatbot && [selectedChatbot]}
                onChange={(chatbot) =>
                    navigate(`/dashboard/ai-chatbot/${chatbot[0].value}`)
                }
            >
                <Combobox.Trigger
                    className={
                        "items-between w-full cursor-pointer rounded-lg py-1 hover:text-neutral-400"
                    }
                >
                    <p className={"line-clamp-1 font-medium"}>
                        {selectedChatbot?.label || "Select Chatbot"}
                    </p>
                    <ChevronUpDownIcon className={"size-4"} />
                </Combobox.Trigger>
                <Combobox.Panel className={"w-60"}>
                    <Combobox.Lists>
                        {chatbotOptions.map((chatbot) => (
                            <Combobox.Item key={chatbot.value} value={chatbot}>
                                {(selected) => (
                                    <ComboboxDefaultOption
                                        option={chatbot}
                                        selected={selected}
                                    />
                                )}
                            </Combobox.Item>
                        ))}
                    </Combobox.Lists>
                    <Combobox.Footer />
                </Combobox.Panel>
            </Combobox>
        </InsureData>
    );
};
