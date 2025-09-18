import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type LinkType,
    useGetLinkList,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/resources";
import Card from "~/components/card";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import LinkListItem from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/link-list-item";
import LinkLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/links/link-list-loading";
import { LinkNewIcon } from "~/components/icons";
import { Outlet } from "react-router";
import Pagination from "~/components/pagination";
import React from "react";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "domainPath", label: "Domain Path" },
    { id: "lastUpdate", label: "Last Update" },
    { id: "createdOn", label: "Created On" },
    { id: "status", label: "Status" },
    { id: "actions", label: "Actions" },
];

const Table = createTable<LinkType>();

const Links = () => {
    const [searchParams] = useSearchParamsState();
    const { linkList, isLoadingLinks } = useGetLinkList(searchParams);

    const EmptyState = useEmptyState({
        ctaLabel: "Add Link",
        ctaLink: "new",
        illustration: "/images/empty-folder.png",
        noDataText: `There are no Links at the moment.
        To populate this section please click the add new urls button
        to add website links.`,
        noDataTitle: "No Links Available!",
        shouldShow: !linkList?.data?.length && !isLoadingLinks,
    });

    const totalRecords = linkList?.pagination.totalPages ?? 0;

    return (
        <>
            <Outlet />
            <section
                className={"no-scrollbar h-[75vh] space-y-4 overflow-y-scroll"}
            >
                <div className={"flex w-full items-center justify-between"}>
                    <div>
                        <h1 className={"mb-1 text-lg font-semibold"}>
                            Website Urls
                        </h1>
                        {!!linkList?.data.length && (
                            <p className={"text-sm text-gray-400"}>
                                Last Update: {linkList.data[0].lastUpdate}
                            </p>
                        )}
                    </div>
                    <div className={"flex gap-2"}>
                        <LinkButton
                            leftIcon={<LinkNewIcon className={"size-4"} />}
                            intent={"primary"}
                            className={"flex flex-row items-center gap-2"}
                            href={"new"}
                        >
                            Add New Url
                        </LinkButton>
                        {/* Commented till when the feature will be implemented */}
                        {/*<LinkButton*/}
                        {/*    leftIcon={<CSVIcon className={"size-4"} />}*/}
                        {/*    intent={"ghost"}*/}
                        {/*    className={"flex flex-row items-center gap-2"}*/}
                        {/*>*/}
                        {/*    Import CSV*/}
                        {/*</LinkButton>*/}
                    </div>
                </div>
                <Card className="space-y-4">
                    <div className="flex flex-wrap justify-between gap-4 px-5">
                        <SearchBox />
                    </div>

                    <Table
                        data={linkList?.data ?? []}
                        disableRowSelection={true}
                    >
                        <Table.Header headers={columnHeaders} />
                        <InsureData
                            data={linkList?.data}
                            loading={isLoadingLinks}
                            loadingElement={<LinkLoading />}
                        >
                            <Table.Body>
                                {(link) => <LinkListItem {...link} />}
                            </Table.Body>
                        </InsureData>
                    </Table>
                    <EmptyState />

                    <Pagination
                        totalPages={totalRecords}
                        currentPage={linkList?.pagination.currentPage || 1}
                        displaySize={10}
                    />
                </Card>
            </section>
        </>
    );
};

export default Links;
export const ErrorBoundary = () => <GeneralErrorBoundary />;
