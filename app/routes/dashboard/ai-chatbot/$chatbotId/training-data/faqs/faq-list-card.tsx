import { PencilEditIcon, TrashIcon } from "~/components/icons";
import Card from "~/components/card";
import type { FAQType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/resources";
import IconButton from "~/components/buttons/icon-button";
import React from "react";
import { useDeleteFAQ } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/delete/$faqId";
import { useNavigate } from "react-router";
import { useNavigationState } from "r3-utils/hooks";

interface Props {
    faq: FAQType;
}

const FaqListCard = ({ faq }: Props) => {
    const { handleDelete } = useDeleteFAQ();
    const { isBusy, headingLocation } = useNavigationState();
    const navigate = useNavigate();

    const handleEdit = () => {
        navigate(`edit/${faq.id}`, {
            state: { faq },
        });
    };

    const isDeletingFAQ = isBusy && headingLocation?.includes(faq.id);
    return (
        <Card key={faq.id} className={"w-full p-4"}>
            <div className={"mb-3 flex w-full items-center"}>
                <div className={"flex w-full items-start justify-between"}>
                    <div className={"w-4/5"}>
                        <h1 className={"font-medium"}>{faq.question}</h1>
                    </div>
                    <div className={"flex w-1/5 justify-end gap-2"}>
                        <IconButton
                            loading={isDeletingFAQ}
                            icon={
                                <TrashIcon className={"size-5 text-red-500"} />
                            }
                            onClick={() => handleDelete(String(faq.id))}
                        />
                        <IconButton
                            icon={<PencilEditIcon className={"size-5"} />}
                            onClick={() => handleEdit()}
                        />
                    </div>
                </div>
            </div>
            <div className={"space-y-1"}>
                <p className={"font-light text-zinc-400"}>{faq.answer}</p>
            </div>
        </Card>
    );
};

export default FaqListCard;
