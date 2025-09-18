import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type DocumentType,
    useGetDocumentList,
} from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/resources";
import Card from "~/components/card";
import DocumentListItem from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/document-list-item";
import DocumentLoading from "~/routes/dashboard/ai-chatbot/$chatbotId/training-data/documents/document-loading";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import { Outlet } from "react-router";
import Pagination from "~/components/pagination";
import React from "react";
import SearchBox from "~/components/search-box";
import { UploadDocumentIcon } from "~/components/icons";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "fileName", label: "File Name" },
    { id: "createdOn", label: "Created On" },
    { id: "updatedAt", label: "Last Updated" },
    { id: "status", label: "Status" },
    { id: "actions", label: "Actions" },
];

const Table = createTable<DocumentType>();

const Documents = () => {
    const [searchParams] = useSearchParamsState();
    const { documentList, isLoadingDocuments } =
        useGetDocumentList(searchParams);

    const EmptyState = useEmptyState({
        ctaLabel: "Upload Document",
        ctaLink: "new",
        illustration: "/images/empty-folder.png",
        noDataText: `There are no Documents at the moment.
        To populate this section please click the add new document button
        to add documents.`,
        noDataTitle: "No Documents Available!",
        shouldShow: !documentList?.data?.length && !isLoadingDocuments,
    });

    const totalRecords = documentList?.pagination.totalPages ?? 0;

    return (
        <>
            <Outlet />
            <section
                className={"no-scrollbar h-[75vh] space-y-4 overflow-y-scroll"}
            >
                <div className={"flex w-full items-center justify-between"}>
                    <div>
                        <h1 className={"mb-1 text-lg font-semibold"}>
                            Uploaded Documents
                        </h1>

                        {!!documentList?.data.length && (
                            <p className={"text-sm text-gray-400"}>
                                Last Update: {documentList.data[0].lastUpdate}
                            </p>
                        )}
                    </div>
                    <div className={"flex gap-2"}>
                        <LinkButton
                            leftIcon={
                                <UploadDocumentIcon
                                    className={"size-4 text-white"}
                                />
                            }
                            intent={"primary"}
                            className={"flex flex-row items-center gap-2"}
                            href={"new"}
                        >
                            Upload Document
                        </LinkButton>
                    </div>
                </div>
                <Card className="space-y-4">
                    <div className="flex flex-wrap justify-between gap-4 px-5">
                        <SearchBox />
                    </div>

                    <Table
                        data={documentList?.data ?? []}
                        disableRowSelection={true}
                    >
                        <Table.Header headers={columnHeaders} />
                        <InsureData
                            data={documentList?.data}
                            loading={isLoadingDocuments}
                            loadingElement={<DocumentLoading />}
                        >
                            <Table.Body>
                                {(document) => (
                                    <DocumentListItem {...document} />
                                )}
                            </Table.Body>
                        </InsureData>
                    </Table>
                    <EmptyState />

                    <Pagination
                        totalPages={totalRecords}
                        currentPage={documentList?.pagination.currentPage || 1}
                        displaySize={10}
                    />
                </Card>
            </section>
        </>
    );
};

export default Documents;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
