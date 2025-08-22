import { Auth } from "r3-utils/auth";
import { env } from "~/utils/env.server";
import { HttpClient } from "r3-utils/http-client";
import { remember } from "@epic-web/remember";
import { type UserType } from "~/api/auth/schemas";

/**
 * Represents an instance of the `Auth` class configured for application authentication.
 *
 * This variable initializes and stores the authentication configuration using the `Auth` constructor.
 * The authentication setup includes:
 * - Cookie-based session with a specified name and secret.
 *
 * It is wrapped with the `remember` function to cache the instance under the key "auth".
 */
export const auth = remember(
    "auth",
    () =>
        new Auth<UserType>({
            cookie: {
                httpOnly: true,
                name: "notify-africa",
                secrets: [env.SESSION_SECRET],
            },
            loginPageUrl: "/auth/login",
            logoutPageUrl: "/auth/logout",
        })
);

/**
 * Represents an instance of an HTTP client used for making HTTP requests.
 * This instance is created using the `HttpClient` class with a base URL
 * fetched from the environment configuration (`env.API_BASE_URL`).
 * The `httpClient` instance is memoized to ensure a single reusable instance
 * throughout the application's lifecycle.
 */
export const aiHttpClient = remember(
    "aiChatbotHttpClient",
    () => new HttpClient({ baseUrl: env.AI_API_BASE_URL })
);

export const smsHttpClient = remember(
    "bulkSmsHttpClient",
    () => new HttpClient({ baseUrl: env.SMS_API_BASE_URL })
);
