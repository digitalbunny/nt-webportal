import { ArrowRightUpIcon } from "~/components/icons";

import Badge from "~/components/badge";
import Highlight from "~/components/highlight";

const ExampleBadges = () => {
    return (
        <div className="flex flex-wrap items-center gap-4">
            <Badge intent="primary">Primary Badge</Badge>
            <Badge intent="info">Info Badge</Badge>
            <Badge intent="success">Success Badge</Badge>
            <Badge intent="warning">Warning Badge</Badge>
            <Badge intent="danger">Danger Badge</Badge>
            <Badge intent="ghost">Ghost Badge</Badge>
            <Badge intent="info">
                <div className="flex">
                    <span>Badge with Icon</span>
                    <ArrowRightUpIcon className="ml-1.5 size-4" />
                </div>
            </Badge>
            <Highlight>Highlight First Campaign</Highlight>
        </div>
    );
};

export default ExampleBadges;
