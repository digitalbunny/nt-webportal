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
                "center h-screen bg-gradient-to-b from-blue-500 to-blue-700 text-4xl text-blue-100"
            }
        >
            Remix Core Stater Pack!
        </section>
    );
}
