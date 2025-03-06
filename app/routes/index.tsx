export function meta() {
    return [
        { title: "Remix stater Pack" },
        { content: "This is a Remix starter pack", name: "description" },
    ];
}

export default function Index() {
    return (
        <section
            className={
                "center h-screen flex-col space-y-2 bg-gradient-to-b from-blue-500 to-blue-700"
            }
        >
            <h1 className={"text-4xl text-blue-100"}>React Router V7</h1>

            <small className={"font-medium italic text-blue-200"}>
                Core Stater Pack!
            </small>
        </section>
    );
}
