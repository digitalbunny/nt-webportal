import Avatar from "~/components/avatar";
import AvatarCard from "~/components/cards/avatar-card";
import { DotsVerticalIcon } from "~/components/icons";

const ExampleAvatars = () => {
    return (
        <div className="flex flex-wrap items-center gap-4">
            <Avatar name={"Juma Pesambili"} size={48} className="rounded-xl" />

            <Avatar
                name={"Juma Pesambili"}
                url="https://i.pravatar.cc/400"
                size={48}
                className="rounded-xl"
            />

            <Avatar
                name={"Fadhili Ngalawa"}
                size={48}
                className="rounded-full"
            />

            <Avatar
                name={"Fadhili Ngalawa"}
                url="https://i.pravatar.cc/400"
                size={48}
                className="rounded-full"
            />

            <div className="h-0.5 w-32 bg-gray-200"></div>

            <AvatarCard
                title="Kevin Msemakweli"
                description="+255754909090"
                avatar={
                    <Avatar
                        name={"Kevin Msemakweli"}
                        size={48}
                        className="rounded-xl"
                    />
                }
            />

            <AvatarCard
                title="Janet Uronu"
                description="+255754909090"
                titleClassName="text-base font-semibold"
                avatar={
                    <Avatar
                        name={"Janet Uronu"}
                        url="https://i.pravatar.cc/400"
                        size={48}
                        className="rounded-full"
                    />
                }
                className="w-1/4 rounded-2xl border border-gray-200 px-4 py-3"
            >
                <DotsVerticalIcon className="size-4" />
            </AvatarCard>
        </div>
    );
};

export default ExampleAvatars;
