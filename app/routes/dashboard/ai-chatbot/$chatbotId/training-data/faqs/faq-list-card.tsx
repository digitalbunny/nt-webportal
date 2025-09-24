import { PencilEditIcon, TrashIcon } from "~/components/icons";
import React, { type FC } from "react";
import Card from "~/components/card";
import type { FAQType } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/resources";
import IconButton from "~/components/buttons/icon-button";
import { useDeleteFAQ } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/delete/$faqId";
import { useNavigationState } from "r3-utils/hooks";

const FaqListCard: FC<FAQType> = ({ answer, question, id }) => {
    const { handleDelete } = useDeleteFAQ();
    const { isBusy, headingLocation } = useNavigationState();

    const isDeletingFAQ = isBusy && headingLocation?.includes(id);
    return (
        <Card key={id} className={"w-full p-4"}>
            <div className={"mb-3 flex w-full items-center"}>
                <div className={"flex w-full items-start justify-between"}>
                    <div className={"w-4/5"}>
                        <h1 className={"font-medium"}>{question}</h1>
                    </div>
                    <div className={"flex w-1/5 justify-end gap-2"}>
                        <IconButton
                            loading={isDeletingFAQ}
                            icon={
                                <TrashIcon className={"size-5 text-red-500"} />
                            }
                            onClick={() => handleDelete(String(id))}
                        />
                        <IconButton
                            icon={<PencilEditIcon className={"size-5"} />}
                        />
                    </div>
                </div>
            </div>
            <div className={"space-y-1"}>
                <p className={"font-light text-zinc-400"}>{answer}</p>
            </div>
        </Card>
    );
};

export default FaqListCard;
