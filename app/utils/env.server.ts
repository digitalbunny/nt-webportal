import { createEnvSchema, validateEnv } from "r3-utils/utils";

const envSchema = createEnvSchema({
    AI_API_BASE_URL: {
        requiredIn: ["development", "production"],
        type: "string",
    },
    SESSION_SECRET: {
        requiredIn: ["development", "production"],
        type: "string",
    },
    SMS_API_BASE_URL: {
        requiredIn: ["development", "production"],
        type: "string",
    },
});

export const env = validateEnv(envSchema);
