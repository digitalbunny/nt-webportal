import MessageCard from "~/components/cards/message-card";

const ExampleChat = () => {
    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <MessageCard
                size={40}
                name={"Kaluhije Katamba"}
                text={`Are we meeting today?. Project has been already finished 
                and I have results to show you`}
            >
                <div className="flex items-center gap-2 text-xs">
                    <span>Kaluhije Katamba</span>
                    <div className="h-0.5 w-0.5 bg-gray-800" />
                    <span>09:28 AM</span>
                </div>
            </MessageCard>

            <MessageCard
                name={"Juma Ngogole"}
                url="https://i.pravatar.cc/400"
                text={`Well I am not sure. The rest of the team is not here yet. 
                Maybe in an hour or so? Have you faced any problems at the last 
                phase of the project`}
                reverse
            >
                <div className="flex items-center justify-end gap-2 text-xs">
                    <span>Juma Ngogole</span>
                    <div className="h-0.5 w-0.5 bg-gray-800" />
                    <span>09:28 AM</span>
                </div>
            </MessageCard>
        </div>
    );
};

export default ExampleChat;
