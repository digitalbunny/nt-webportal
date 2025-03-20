import { env } from "~/utils/env.server";

export const meta = () => [
    { title: "Remix stater Pack" },
    { content: "This is a Remix starter pack", name: "description" },
];

const Index = () => (
    <section
        className={
            "center from-primary to-primary-700 h-screen flex-col space-y-2 bg-linear-to-b"
        }
    >
        <h1 className={"text-4xl text-blue-100"}>React Router V7</h1>

        <small className={"font-medium text-blue-200 italic"}>
            Core Stater Pack!
        </small>
    </section>
);
export default Index;

export const loader = () => {
    console.log("[env]", env.SESSION_SECRET);
    return null;
};
