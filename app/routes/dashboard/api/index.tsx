import Card from "~/components/card";
import CopyButton from "~/components/buttons/copy-button";
import { Link } from "react-router";
import PageHeader from "~/components/page-header";
import { useAppContext } from "~/providers/app-provider";

const ApiKeys = () => {
    const { authUser } = useAppContext();

    return (
        <div className="space-y-8 p-8">
            <PageHeader
                title={"API Token"}
                description={
                    "Keys to authorize access and ensure smooth integration with Notify Services"
                }
            />
            <Card className={"w-fit py-0"}>
                <div
                    className={
                        "flex items-center justify-between rounded-t-xl bg-gray-50 p-2"
                    }
                >
                    <h1 className={"text-sm font-semibold"}>API Token</h1>
                    <CopyButton textToCopy={authUser?.token ?? ""} />
                </div>
                <div className={"p-4 text-sm text-gray-500"}>
                    {authUser?.token}
                </div>
            </Card>
            <Card className={"w-fit py-0"}>
                <div
                    className={
                        "flex items-center justify-between rounded-t-xl bg-gray-50 p-2"
                    }
                >
                    <h1 className={"text-sm font-semibold"}>Base URL</h1>
                    <CopyButton textToCopy={"https://api.notify.africa/v2"} />
                </div>
                <div className={"p-4 text-sm text-gray-500"}>
                    <Link
                        to={"https://api.notify.africa/v2"}
                        className={"hover:text-secondary-500 underline"}
                    >
                        https://api.notify.africa/v2
                    </Link>
                </div>
            </Card>

            <div className={"space-y-2"}>
                <h1 className={"text-sm font-semibold"}>Documentation:</h1>
                <Link
                    to={
                        "https://docs.notify.africa/docs/api-token/obtain-api-token"
                    }
                    className={
                        "hover:text-secondary-500 text-sm font-light text-gray-500 underline"
                    }
                >
                    https://docs.notify.africa/docs/api-token/obtain-api-token
                </Link>
            </div>
        </div>
    );
};

export default ApiKeys;
