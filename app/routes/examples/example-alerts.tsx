import { AlertContainer, useAlerts } from "~/providers/alerts";
import type { BadgeType } from "~/types";

import BasicButton from "~/components/buttons/basic-button";

const ExampleAlerts = () => {
    const { confirm } = useAlerts();

    const handleOpenAlert = async (type: BadgeType) => {
        return await confirm({
            cancelText: "Cancel",
            message: "This is a custom alert dialog made for Notify CMS !",
            title: `${type.toUpperCase()} ALERT!`,
            type: type,
        });
    };

    return (
        <div>
            <AlertContainer />
            <div className="flex flex-wrap gap-4">
                <BasicButton
                    intent="primary"
                    onClick={() => handleOpenAlert("info")}
                >
                    Info Alert
                </BasicButton>
                <BasicButton
                    intent="secondary"
                    onClick={() => handleOpenAlert("success")}
                >
                    Alert Success
                </BasicButton>

                <BasicButton
                    intent="ghost"
                    className="border-transparent bg-gray-200 hover:bg-gray-200"
                    onClick={() => handleOpenAlert("danger")}
                >
                    Alert Danger
                </BasicButton>

                <BasicButton
                    intent="ghost"
                    onClick={() => handleOpenAlert("warning")}
                >
                    Alert Warning
                </BasicButton>
            </div>
        </div>
    );
};

export default ExampleAlerts;
