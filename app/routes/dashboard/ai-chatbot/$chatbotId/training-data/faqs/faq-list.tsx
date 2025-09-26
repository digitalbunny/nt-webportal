import FaqListCard from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/faq-list-card";
import FAQListLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/faq-list-loading";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetFAQList } from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/faqs/resources";

const FAQList = () => {
    const { faqList, isLoadingFAQs } = useGetFAQList();

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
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
                            {/*<p className={"text-sm text-gray-400"}>*/}
                            {/*    Last Update : Today at {faqs[0].createdAt ?? ""}*/}
                            {/*</p>*/}
                        </div>

                        {faqs.map((faq) => (
                            <FaqListCard key={faq.id} faq={faq} />
                        ))}
                    </div>
                )}
            </InsureData>
            <EmptyState />
        </>
    );
};

export default FAQList;
