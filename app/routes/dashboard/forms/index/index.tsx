import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import FormHeader from "~/routes/dashboard/forms/index/form-header";
import FormListItem from "~/routes/dashboard/forms/index/form-list-item";
import FormListItemLoader from "~/routes/dashboard/forms/loading-elements";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import InsureData from "~/components/insure-data";
import { Outlet } from "react-router";
import Pagination from "~/components/pagination";
import SearchBox from "~/components/search-box";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetFormsList } from "~/routes/dashboard/forms/resources";
import { useSearchParamsState } from "r3-utils/hooks";


const AllForms = () => {
    const [searchParams] = useSearchParamsState();

    const { formsList, isLoadingForms } = useGetFormsList({
        ...searchParams,
    });

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no forms at the moment.
        This section will populate after you create forms.`,
        noDataTitle: "No Forms Available!",
        shouldShow: formsList?.data.length == 0 && !isLoadingForms,
    });

    return (
        <div className="h-screen space-y-8 overflow-auto p-8">
            <Outlet />

            <FormHeader
                title="All Forms"
                description="Manage all campaigns and view report"
            />

            <Card className="space-y-8 px-5">
                <div className="flex flex-wrap justify-between gap-4">
                    <SearchBox />
                </div>

                <InsureData
                    data={formsList?.data}
                    loading={isLoadingForms}
                    loadingElement={<FormListItemLoader />}
                >
                    {(formItem) => (
                        <div className="space-y-4">
                            {formItem.map((item, index) => (
                                <FormListItem formItem={item} key={index} />
                            ))}
                        </div>
                    )}
                </InsureData>

                <EmptyState />

                <Pagination totalPages={1} currentPage={1} />
            </Card>
        </div>
    );
};

export default AllForms;

export const ErrorBoundary = () => <GeneralErrorBoundary />;
