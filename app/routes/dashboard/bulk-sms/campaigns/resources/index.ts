import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import { PaginatedListSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const GroupSchema = z.object({
    id: z.coerce.number({
        message: "id must be a number",
    }),
    name: NoneEmptyStringSchema("name"),
});

export type TypeCampaignGroupSchema = z.infer<typeof GroupSchema>;

export const CampaignSchema = z.object({
    created_by: NoneEmptyStringSchema("created_by"),
    delivered_messages: z.coerce.number({
        message: "delivered_messages must be a number",
    }),
    delivery_rate: z.coerce.number({
        message: "delivered_rate must be a number",
    }),
    groups: z.array(GroupSchema),
    id: z.coerce.number({
        message: "id must be a number",
    }),

    name: NoneEmptyStringSchema("name"),
    total_messages: z.coerce.number({
        message: "total_messages must be a number",
    }),
});

export type TypeCampaign = z.infer<typeof CampaignSchema>;

export const CampaignResponseSchema = PaginatedListSchema(CampaignSchema);
export type TypeCampaignResponse = z.infer<typeof CampaignResponseSchema>;

export type CampaignOptions = QueryOptions &
    FetchOptionsWithoutResource & {
        schedule?: "none" | "daily" | "monthly";
    };

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeCampaignResponse>(
        `/campaigns/list`,
        CampaignResponseSchema,
        queryParams
    );
};

export const useGetCampaigns = (options?: CampaignOptions) => {
    const { q, page, page_size, schedule, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        page_size,
        q,
        schedule,
    });

    const { data: campaigns, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/campaigns/resources?${params}`,
    });
    return { campaigns, isLoading };
};
