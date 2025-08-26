import LinkButton from "~/components/buttons/link-button";
import PageHeader from "~/components/page-header";
import { PlusIcon } from "~/components/icons";

type CampaignHeaderProps = {
    title: string;
    description: string;
    buttonText?: string;
    buttonHref?: string;
};

const CampaignHeader = (props: CampaignHeaderProps) => {
    const {
        title,
        description,
        buttonText = "Create Campaign",
        buttonHref = "/dashboard/bulk-sms/campaigns/new",
    } = props;

    return (
        <PageHeader title={title} description={description}>
            <LinkButton
                href={buttonHref}
                intent={"primary"}
                leftIcon={<PlusIcon className="size-4" />}
            >
                {buttonText}
            </LinkButton>
        </PageHeader>
    );
};

export default CampaignHeader;
