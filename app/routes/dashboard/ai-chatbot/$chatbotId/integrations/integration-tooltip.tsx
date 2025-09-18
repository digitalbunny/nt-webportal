import Card from "~/components/card";
import { type FC } from "react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";

export interface IntegrationToolTipProps {
    title: string;
    description: string;
    featureHeader: string;
    features: string[];
}

const IntegrationTooltip: FC<IntegrationToolTipProps> = ({
    description,
    featureHeader,
    features,
    title,
}) => {
    return (
        <div className={"group"}>
            <div className={"hover:bg-primary-200 rounded-md p-1"}>
                <InformationCircleIcon className={"size-4"} />
            </div>
            <Card
                className={
                    "bg-primary-50 absolute top-0 left-[110%] hidden w-96 space-y-4 p-4 text-xs group-hover:block"
                }
            >
                <div className={"space-y-2"}>
                    <p className={"text-sm font-medium"}>{title}</p>
                    <p className={"text-primary-600 text-xs"}>{description}</p>
                </div>
                <div className={"space-y-2"}>
                    <p className={"text-sm font-medium"}>{featureHeader}</p>
                    {features.map((feature, index) => (
                        <div key={index} className={"flex gap-2 text-xs"}>
                            <p className={"font-medium"}>{index + 1}.</p>
                            <p className={"text-primary-600"}>{feature}</p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default IntegrationTooltip;
