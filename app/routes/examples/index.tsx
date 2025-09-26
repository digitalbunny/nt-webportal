import ExampleAlerts from "~/routes/examples/example-alerts";
import ExampleAvatars from "~/routes/examples/example-avatars";
import ExampleBadges from "~/routes/examples/example-badges";
import ExampleButtons from "~/routes/examples/example-buttons";
import ExampleCards from "~/routes/examples/example-cards";
import ExampleCharts from "~/routes/examples/example-charts";
import ExampleChat from "~/routes/examples/example-chat";
import ExampleChatWidgets from "~/routes/examples/example-chat-widgets";
import ExampleDividers from "~/routes/examples/example-dividers";
import ExampleHeaders from "~/routes/examples/example-headers";
import ExampleInputs from "~/routes/examples/example-inputs";
import ExampleMenus from "~/routes/examples/example-menus";
import ExampleModals from "~/routes/examples/example-modals";
import ExamplePagination from "~/routes/examples/example-pagination";
import ExampleVisitorLocations from "./example-visitor-location";

export type BlockProps = {
    title: string;
    children: React.ReactNode;
};

const Block = (props: BlockProps) => {
    return (
        <div className="relative rounded-md border border-gray-200 px-4 pt-5 pb-3">
            <div className="bg-primary-900 absolute -top-5 left-0 flex h-5 items-center rounded-t-sm px-2 text-xs text-white">
                {props.title}
            </div>
            {props.children}
        </div>
    );
};

const Examples = () => {
    return (
        <div>
            <div className="mx-auto w-full space-y-8 py-12 md:w-5/6">
                <h1>Notify Africa Components</h1>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Block title="Buttons">
                        <ExampleButtons />
                    </Block>

                    <Block title="Badges">
                        <ExampleBadges />
                    </Block>
                </section>

                <Block title="Page Headers">
                    <ExampleHeaders />
                </Block>

                <Block title="Avatar and Avatar Cards">
                    <ExampleAvatars />
                </Block>

                <Block title="Cards">
                    <ExampleCards />
                </Block>

                <Block title="Tables and Pagination">
                    <ExamplePagination />
                </Block>

                <Block title="Menus & Tabs">
                    <ExampleMenus />
                </Block>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Block title="Dividers">
                        <ExampleDividers />
                    </Block>

                    <Block title="Modals & Slide Overs">
                        <ExampleModals />
                    </Block>
                </section>

                <Block title="Chats">
                    <ExampleChat />
                </Block>

                <Block title="Chats Widgets">
                    <ExampleChatWidgets />
                </Block>

                <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Block title="Alerts">
                        <ExampleAlerts />
                    </Block>
                </section>

                <Block title="Form Inputs">
                    <ExampleInputs />
                </Block>

                <Block title="Charts">
                    <ExampleCharts />
                </Block>
                <Block title="Expandables">
                    <ExampleVisitorLocations />
                </Block>
            </div>
        </div>
    );
};

export default Examples;
