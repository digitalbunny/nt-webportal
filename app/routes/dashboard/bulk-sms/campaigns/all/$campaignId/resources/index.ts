import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { GroupSchema } from "~/routes/dashboard/bulk-sms/campaigns/resources";
import type { LoaderFunctionArgs } from "react-router";
import { z } from "zod";

export const CampaignSchema = z.object({
    created_by: NoneEmptyStringSchema("created by must be string"),
    end_date: z.string({ message: "end date must be a string" }).optional(),
    groups: z.array(GroupSchema),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    name: NoneEmptyStringSchema("name must be a string"),
    schedule: NoneEmptyStringSchema("schedule must be a string"),
    sender_id: NoneEmptyStringSchema("sender_id must be a string"),
    start_date: z.string({ message: "start date must be a string" }).optional(),
    time: z.string({ message: "time must be a string" }).optional(),
});

export const MessageSchema = z.object({
    id: z.coerce.number({
        message: "id must be a string",
    }),
    message: NoneEmptyStringSchema("message must be a string"),
    recipient: NoneEmptyStringSchema("recipient must be a string"),
    status: NoneEmptyStringSchema("status must be a string"),
});

export const StatisticSchema = z.object({
    delivered_messages: z.coerce.number({
        message: "delivered messages must be a string",
    }),
    delivery_rate: z.coerce.number({
        message: "delivery rate must be a string",
    }),
    total_messages: z.coerce.number({
        message: "total messages must be a string",
    }),
});

export const CampaignDetailSchema = z.object({
    campaign: CampaignSchema,
    messages: z.array(MessageSchema),
    stats: StatisticSchema,
});

export type TypeCampaignDetail = z.infer<typeof CampaignDetailSchema>;

export const CampaignDetailResponseSchema =
    ApiDetailsSchema(CampaignDetailSchema);
export type TypeCampaignDetailResponse = z.infer<
    typeof CampaignDetailResponseSchema
>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const campaignId = String(params.campaignId);
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<TypeCampaignDetailResponse>(
        `/campaigns/${campaignId}`,
        CampaignDetailResponseSchema
    );
};

export type CampaignOptions = FetchOptionsWithoutResource & {
    campaignId: number;
};

export const useGetCampaignsDetail = (options?: CampaignOptions) => {
    const { campaignId, ...fetchOptions } = options ?? {};

    const { data: campaignDetails, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/campaigns/all/${campaignId}/resources`,
    });

    return { campaignDetails, isLoading };
};
