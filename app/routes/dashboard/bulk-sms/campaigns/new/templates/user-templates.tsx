import BasicButton from "~/components/buttons/basic-button";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import TemplateLoader from "~/routes/dashboard/bulk-sms/campaigns/new/templates/loading";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetTemplates } from "~/routes/dashboard/bulk-sms/templates/resources";
import { useNavigate } from "react-router";

const UserTemplates = () => {
    const navigate = useNavigate();
    const { data: templates, isLoading } = useGetTemplates();

    const EmptyState = useEmptyState({
        ctaLink: "?temp=form",
        illustration: FolderSearchIcon,
        noDataText: `To populate this section please click the create new template button
        to add message template.`,
        noDataTitle: "You havent create any template yet!",
        shouldShow: !isLoading && templates?.data.length == 0,
    });

    return (
        <div>
            <EmptyState />

            <div className="divide-y divide-gray-300">
                <InsureData
                    data={templates?.data}
                    loading={isLoading}
                    loadingElement={<TemplateLoader />}
                >
                    {(templateList) => (
                        <>
                            {templateList.map((temp) => (
                                <div
                                    className="hover:bg-primary-50 flex items-start justify-center gap-4 rounded-md px-3 py-4"
                                    key={temp.id}
                                >
                                    <div className="flex-1 space-y-2">
                                        <h4 className="text-primary-800 text-sm font-medium">
                                            {temp.title}
                                        </h4>
                                        <p className="line-clamp-1 text-xs text-gray-500">
                                            {temp.message}
                                        </p>
                                    </div>

                                    <div className="flex shrink flex-col space-y-4">
                                        <BasicButton
                                            intent="ghost"
                                            className="border-none bg-gray-200"
                                            onClick={() =>
                                                navigate(
                                                    "/dashboard/campaigns/new",
                                                    { state: temp }
                                                )
                                            }
                                        >
                                            Use this template
                                        </BasicButton>
                                        <BasicButton
                                            intent="ghost"
                                            className="border-none bg-transparent p-0 text-xs"
                                        >
                                            Preview
                                        </BasicButton>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </InsureData>
            </div>
        </div>
    );
};

export default UserTemplates;
