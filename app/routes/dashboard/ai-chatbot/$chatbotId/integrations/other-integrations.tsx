import Avatar from "~/components/avatar";
import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import React from "react";

const OtherIntegrations = () => {
    return (
        <div className={"flex flex-col space-y-8"}>
            <h1 className={"font-medium"}>Other Integrations</h1>
            <div className={"grid grid-cols-3 gap-4"}>
                <Card
                    className={
                        "flex flex-col justify-around space-y-2 rounded-lg p-4"
                    }
                >
                    <Avatar
                        name={"Whatsapp"}
                        size={48}
                        className="rounded-full"
                    />
                    <h1 className={"text-lg font-semibold"}>Whatsapp</h1>
                    <p className={"text-xs font-light"}>
                        To access your chatbot using What’sApp Business, connect
                        your What’sApp.
                    </p>
                    <div className={"mt-4 border-t border-gray-200 pt-4"}>
                        <BasicButton
                            intent={"secondary"}
                            className={
                                "bg-secondary-500 w-28 border-none text-black"
                            }
                        >
                            Enable
                        </BasicButton>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default OtherIntegrations;
