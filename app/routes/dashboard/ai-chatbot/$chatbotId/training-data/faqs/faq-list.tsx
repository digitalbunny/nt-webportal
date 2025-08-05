import { PencilEditIcon, TrashIcon } from "~/components/icons";
import Card from "~/components/card";
import FAQListLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/faq-list-loading";
import IconButton from "~/components/buttons/icon-button";
import InsureData from "~/components/insure-data";
import { useDeleteTrainingData } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/delete/$documentId";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetFAQList } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/resources";

const FAQList = () => {
    const { faqList, isLoadingFAQs } = useGetFAQList();
    const { handleDelete } = useDeleteTrainingData();

    const EmptyState = useEmptyState({
        illustration: "",
        noDataText: `There are no Frequently Asked Questions at the moment.
        To populate this section please add new questions.`,
        noDataTitle: "No Frequently Asked Questions Available!",
        shouldShow: !faqList?.data?.length && !isLoadingFAQs,
    });

    return (
        <>
            <InsureData
                data={faqList?.data}
                loading={isLoadingFAQs}
                loadingElement={<FAQListLoading />}
            >
                {(faqs) => (
                    <div className={"space-y-8"}>
                        <div>
                            <h1 className={"mb-1 text-lg font-semibold"}>
                                You have {faqs.length} FAQs
                            </h1>
                            <p className={"text-sm text-gray-400"}>
                                Last Update : Today at 2:32pm
                            </p>
                        </div>

                        {faqs.map((faq) => (
                            <Card key={faq.id} className={"p-4"}>
                                <div
                                    className={
                                        "mb-3 flex w-full items-center justify-end"
                                    }
                                >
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
                                                handleDelete(String(faq.id))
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
                                <div className={"space-y-1"}>
                                    <h1 className={"text-lg font-semibold"}>
                                        {faq.question}
                                    </h1>
                                    <p className={"text-zinc-400"}>
                                        {faq.answer}
                                    </p>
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

export default FAQList;
