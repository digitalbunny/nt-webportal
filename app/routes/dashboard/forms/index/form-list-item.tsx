import { ActionDropdownMenu } from "~/components/dropdown-menus";
import Badge from "~/components/badge";
import Card from "~/components/card";
import { cn } from "~/utils";
import { type FormType } from "~/routes/dashboard/forms/resources";

type FormListItemProps = {
    formItem: FormType;
};

const FormListItem = (props: FormListItemProps) => {
    const { formItem } = props;

    const infoList = [
        { count: formItem.visitors, label: "Visitors" },
        { count: formItem.submissions, label: "Submissions" },
    ];

    return (
        <Card
            className={cn(
                "flex flex-nowrap items-center gap-2",
                "rounded-lg border border-zinc-200 p-3"
            )}
        >
            <section className="flex w-full items-center gap-4 md:w-3/5">
                <img
                    src={formItem.thumbnail}
                    className="bg-primary-100 h-32 w-1/4 rounded-lg object-cover object-center"
                />

                <div className="flex-1">
                    <Badge intent="primary" className="mb-4 text-xs">
                        Profile Update
                    </Badge>
                    <h3 className="text-primary-700 text-lg font-bold">
                        {formItem.name}
                    </h3>
                    <small className="text-primary-400 font-medium">
                        {new Date(formItem.createdAt).toDateString()}
                    </small>
                </div>
            </section>

            <section className="flex w-full items-center justify-around gap-4 md:w-2/5">
                {infoList.map((info) => (
                    <div
                        className="flex flex-col items-center space-y-2"
                        key={info.label}
                    >
                        <p className="text-primary-400 text-xs font-medium">
                            {info.label}
                        </p>
                        <p className="text-primary-800 text-lg font-bold xl:text-xl">
                            {info.count}
                        </p>
                    </div>
                ))}

                <div className="justify-self-end">
                    <ActionDropdownMenu
                        menuItems={[
                            {
                                name: "View",
                                onClick: () => {},
                            },
                            {
                                danger: true,
                                divider: true,
                                name: "Delete",
                                onClick: () => {},
                            },
                        ]}
                    />
                </div>
            </section>
            {/* <LinkButton
                href={buttonHref}
                intent={"primary"}
                leftIcon={<PlusIcon className="size-4" />}
            >
                {buttonText}
            </LinkButton> */}
        </Card>
    );
};

export default FormListItem;
