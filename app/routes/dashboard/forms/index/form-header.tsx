import LinkButton from "~/components/buttons/link-button";
import PageHeader from "~/components/page-header";
import { PlusIcon } from "~/components/icons";

type FormHeaderProps = {
    title: string;
    description: string;
    buttonText?: string;
    buttonHref?: string;
};

const FormHeader = (props: FormHeaderProps) => {
    const {
        title,
        description,
        buttonText = "Create Form",
        buttonHref = "/dashboard/forms/new",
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

export default FormHeader;
