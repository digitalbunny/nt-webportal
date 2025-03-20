// 💡 export globally reusable type definitions

import { ParsedSearchParams } from "@bonny-kato/r3-utils/utils";

export interface QueryOptions extends ParsedSearchParams {
    /**
     * The search query string to filter results.
     */
    q?: string;

    /**
     * The page number for pagination.
     */
    page?: number;
}
