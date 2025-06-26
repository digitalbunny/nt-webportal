import { ArrowRightIcon } from "~/components/icons";
import LinkButton from "~/components/buttons/link-button";
import { redirect } from "react-router";

export const loader = () => {
    if (process.env.NODE_ENV !== "development") {
        return redirect("/auth/login");
    }

    return null;
};

export const meta = () => [
    { title: "Notify Africa CMS" },
    { content: "this is Notify Africa CMS", name: "description" },
];

const Index = () => (
    <section
        className={
            "center from-primary-900 to-primary-950 h-screen flex-col space-y-2 bg-linear-to-b"
        }
    >
        <h1 className={"text-primary-500 mb-8 text-4xl font-bold"}>
            Notify Africa CMS
        </h1>

        <div className="text-secondary-600 flex gap-4">
            <LinkButton
                intent="secondary"
                href={"/auth/login"}
                rightIcon={<ArrowRightIcon className="size-4" />}
            >
                Login Page
            </LinkButton>
            <LinkButton
                intent="secondary"
                href={"/dashboard"}
                rightIcon={<ArrowRightIcon className="size-4" />}
            >
                Dashboard
            </LinkButton>
            <LinkButton
                intent="ghost"
                href={"/examples"}
                rightIcon={<ArrowRightIcon className="size-4" />}
            >
                Examples
            </LinkButton>
        </div>
    </section>
);
export default Index;
