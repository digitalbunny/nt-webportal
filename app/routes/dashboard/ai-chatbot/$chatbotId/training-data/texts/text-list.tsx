import { PencilEditIcon, TrashIcon } from "~/components/icons";
import Badge from "~/components/badge";
import Card from "~/components/card";
import IconButton from "~/components/buttons/icon-button";
import InsureData from "~/components/insure-data";
import React from "react";
import TextListLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/texts/text-list-loading";
import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/delete/$documentId";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetTextList } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/texts/resources";

const TextList = () => {
    const { textList, isLoadingTexts } = useGetTextList();
    const { handleDelete } = useDeleteTrainingData();

    const EmptyState = useEmptyState({
        illustration: "",
        noDataText: `There are no Texts at the moment.
        To populate this section please add new texts for training.`,
        noDataTitle: "No Texts Available!",
        shouldShow: !textList?.data?.length && !isLoadingTexts,
    });

    return (
        <>
            <InsureData
                data={textList?.data}
                loading={isLoadingTexts}
                loadingElement={<TextListLoading />}
            >
                {(texts) => (
                    <div className={"space-y-8"}>
                        <div>
                            <h1 className={"mb-1 text-lg font-semibold"}>
                                You have {texts.length} texts
                            </h1>
                            <p className={"text-sm text-gray-400"}>
                                Last Update : Today at 2:32pm
                            </p>
                        </div>

                        {texts.map((text) => (
                            <Card key={text.id} className={"p-4"}>
                                <div
                                    className={
                                        "mb-3 flex items-center justify-between"
                                    }
                                >
                                    <div>
                                        <Badge intent={"success"}>
                                            Trained
                                        </Badge>
                                    </div>
                                    <div className={"flex gap-2"}>
                                        <IconButton
                                            icon={
                                                <TrashIcon
                                                    className={
                                                        "size-5 text-red-500"
                                                    }
                                                />
                                            }
                                            onClick={() =>
                                                handleDelete(String(text.id))
                                            }
                                        />
                                        <IconButton
                                            icon={
                                                <PencilEditIcon
                                                    className={"size-5"}
                                                />
                                            }
                                        />
                                    </div>
                                </div>
                                <div>
                                    <p>{text.text}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </InsureData>
            <EmptyState />
        </>
    );
};

export default TextList;
