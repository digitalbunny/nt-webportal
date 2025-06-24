import {
    ChevronRightIcon,
    MegaphoneIcon,
    PencilEditIcon,
} from "~/components/icons";

import BasicButton from "~/components/buttons/basic-button";
import LinkButton from "~/components/buttons/link-button";

const ExampleButtons = () => {
    return (
        <div className="flex flex-wrap items-center gap-4">
            <BasicButton intent={"primary"} loading={true}>
                Loading Button
            </BasicButton>

            <BasicButton
                intent={"primary"}
                leftIcon={<MegaphoneIcon className="size-4" />}
            >
                Create Campain Now
            </BasicButton>
            <BasicButton
                intent={"ghost"}
                rightIcon={<ChevronRightIcon className="size-4" />}
            >
                Manager Sender IDs
            </BasicButton>
            <BasicButton
                intent={"ghost"}
                className="bg-secondary-900 text-white"
            >
                Create API Key
            </BasicButton>
            <BasicButton
                intent={"ghost"}
                className="border-none bg-gray-200 text-gray-500 hover:bg-gray-200"
            >
                Cancel Process
            </BasicButton>
            <LinkButton href="/" intent={"secondary"}>
                Invite Users
            </LinkButton>
            <BasicButton
                intent={"ghost"}
                className="border-none p-0 hover:bg-white"
                leftIcon={<PencilEditIcon className="size-4" />}
            >
                Compose Message
            </BasicButton>
        </div>
    );
};

export default ExampleButtons;
