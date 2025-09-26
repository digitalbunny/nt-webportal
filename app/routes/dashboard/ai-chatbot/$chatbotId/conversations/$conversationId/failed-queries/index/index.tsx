import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { SlideOver } from "~/components/slider-over/slide-over";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetFailedQueryList } from "~/routes/dashboard/ai-chatbot/$chatbotId/conversations/$conversationId/failed-queries/resources";

const FailedQueriesDetails = () => {
    const { failedQueriesList, isLoadingFailedQueries } =
        useGetFailedQueryList();

    const EmptyState = useEmptyState({
        illustration: "/images/empty-chat.png",
        illustrationClassName: "h-44 w-auto",
        noDataText: `There is no failed queries found in this session at the moment.`,
        noDataTitle: "No Failed Queries Available!",
        shouldShow: !failedQueriesList?.data.length && !isLoadingFailedQueries,
    });

    return (
        <InsureData
            data={failedQueriesList?.data}
            loading={isLoadingFailedQueries}
            loadingElement={<></>}
        >
            {(queries) => (
                <>
                    <SlideOver.Header className="border-b border-gray-200 pb-4">
                        <h2 className="text-xl font-medium">
                            Failed Queries ({queries.length})
                        </h2>
                    </SlideOver.Header>
                    <SlideOver.Content className="space-y-4 overflow-y-auto py-4">
                        <ul className="space-y-2">
                            {queries.map((query, index) => (
                                <Card key={index} className={"px-4"}>
                                    <div
                                        className={"mb-2 flex justify-between"}
                                    >
                                        <p className="flex-wrap font-medium">
                                            {query.query || "Untitled Query"}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {query.failureCount}
                                        </p>
                                    </div>
                                    <div className={"text-primary-300 text-xs"}>
                                        Last Failure: {query.lastFailure}
                                    </div>
                                </Card>
                            ))}
                        </ul>
                        <EmptyState />
                    </SlideOver.Content>
                </>
            )}
        </InsureData>
    );
};

export default FailedQueriesDetails;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
