import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
    content: ["./app/**/{**,.client,.server}/**/*.{js,jsx,ts,tsx}"],
    plugins: [],
    theme: {
        extend: {
            fontFamily: {
                "jetbrains-mono": ["JetBrains Mono", ...fontFamily.sans],
            },
        },
    },
} satisfies Config;
