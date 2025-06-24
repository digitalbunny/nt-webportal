import Divider from "~/components/divider";

const ExampleDividers = () => {
    return (
        <div className="space-y-8 text-xs text-gray-500">
            <section className="flex items-center gap-4">
                <Divider axis="x" />
                <span>March 27, 2025</span>
                <Divider axis="x" />
            </section>

            <section className="flex items-center gap-4">
                <span>March 27, 2025</span>
                <Divider axis="x" />
            </section>

            <section className="flex items-center gap-4 text-sm font-medium">
                <span>Inbox</span>
                <Divider axis="y" />
                <span>Sent</span>
                <Divider axis="y" />
                <span>Draft</span>
            </section>
        </div>
    );
};

export default ExampleDividers;
