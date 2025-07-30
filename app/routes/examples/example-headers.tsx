import BasicButton from "~/components/buttons/basic-button";
import PageHeader from "~/components/page-header";

const ExampleHeaders = () => {
    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <PageHeader
                title="Sent Campaings"
                description="Manage sent campaings and view the report"
            ></PageHeader>

            <PageHeader
                title="Contact Groups"
                description="Manage created groups and view the contact"
            >
                <BasicButton intent={"ghost"}>Create Group</BasicButton>
            </PageHeader>
        </div>
    );
};

export default ExampleHeaders;
