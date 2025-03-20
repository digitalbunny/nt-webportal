import { createEnvSchema, validateEnv } from "@bonny-kato/r3-utils/utils";

const envSchema = createEnvSchema({
    API_BASE_URL: {
        requiredIn: ["development", "production"],
        type: "string",
    },
    SESSION_SECRET: {
        requiredIn: ["development", "production"],
        type: "string",
    },
});

export const env = validateEnv(envSchema);
