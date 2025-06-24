import {
    ChartBarIcon,
    ContactIcon,
    MegaphoneIcon,
    MessageDoneIcon,
    StackedCoinsIcon,
} from "~/components/icons";

import ActionCard from "~/components/cards/action-card";
import BasicButton from "~/components/buttons/basic-button";
import StatisticsCard from "~/components/cards/statistics-card";

const ExampleCards = () => {
    return (
        <div className="ms:grid-cols-2 grid grid-cols-1 gap-4 lg:grid-cols-4">
            <ActionCard
                title="Import Contacts"
                description="View and Request sender ID"
                icon={<ContactIcon className="text-secondary-600 size-10" />}
            >
                <BasicButton
                    intent="ghost"
                    className="border-0 p-0 font-medium text-gray-500 hover:bg-transparent"
                >
                    Upload Here
                </BasicButton>
            </ActionCard>
            <ActionCard
                title="Create Campaign"
                description="Send your message in groups"
                icon={<MegaphoneIcon className="text-secondary-600 size-10" />}
            >
                <BasicButton
                    intent="ghost"
                    className="border-0 p-0 font-medium text-gray-500 hover:bg-transparent"
                >
                    Send Now
                </BasicButton>
            </ActionCard>
            <ActionCard
                title="View Report"
                description="Get reports from all campaings"
                icon={<ChartBarIcon className="text-secondary-600 size-10" />}
            >
                <BasicButton
                    intent="ghost"
                    className="border-0 p-0 font-medium text-gray-500 hover:bg-transparent"
                >
                    View Here
                </BasicButton>
            </ActionCard>

            <StatisticsCard
                title="Total Message Sent"
                value="2,440"
                icon={<MessageDoneIcon className="size-5 text-gray-500" />}
            >
                <p className="text-xs">+1.25% from previous rate</p>
            </StatisticsCard>

            <StatisticsCard
                title="Messages Balance"
                value="9,310"
                icon={<StackedCoinsIcon className="size-5 text-gray-500" />}
            />

            <StatisticsCard
                title="Average Delivery Time"
                value="1.42"
                unit="ms"
                icon={<MessageDoneIcon className="size-5 text-gray-500" />}
            />
        </div>
    );
};

export default ExampleCards;
