import LinkButton from "~/components/buttons/link-button";
import PageHeader from "~/components/page-header";
import { PlusIcon } from "~/components/icons";

type CampaignHeaderProps = {
    title: string;
    description: string;
};

const CampaignHeader = (props: CampaignHeaderProps) => {
    return (
        <PageHeader title={props.title} description={props.description}>
            <LinkButton
                href={"/dashboard/campaigns/new"}
                intent={"primary"}
                leftIcon={<PlusIcon className="size-4" />}
            >
                Create Campaign
            </LinkButton>
        </PageHeader>
    );
};

export default CampaignHeader;
