import { UploadIcon, UserIcon } from "~/components/icons";
import { ActionDropdownMenu } from "~/components/dropdown-menus";
import BasicButton from "~/components/buttons/basic-button";
import type { IDropdownMenu } from "~/components/dropdown-menus/common";
import LinkButton from "~/components/buttons/link-button";
import { useNavigate } from "react-router";

const ContactActionMenus = () => {
    const navigate = useNavigate();

    const contactMenus: IDropdownMenu[] = [
        {
            icon: <UserIcon />,
            name: "Add Manually",
            onClick: () => navigate("/dashboard/bulk-sms/contacts/all/new"),
        },
        {
            icon: <UploadIcon />,
            name: "Import Contacts",
            onClick: () => navigate("/dashboard/bulk-sms/contacts/all/import"),
        },
    ];

    return (
        <div className="flex items-center gap-4">
            <LinkButton
                href="/dashboard/bulk-sms/contacts/groups/new"
                intent={"ghost"}
            >
                Create New Group
            </LinkButton>

            <ActionDropdownMenu
                menuItems={contactMenus}
                trigger={
                    <BasicButton intent={"primary"}>Add Contacts</BasicButton>
                }
            />
        </div>
    );
};

export default ContactActionMenus;
