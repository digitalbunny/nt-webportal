import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { z } from "zod";

export const SenderIdStatsSchema = z.object({
    approvedSenderIds: z.number({ message: "Approved Sender Ids" }),
    pendingSenderIds: z.number({ message: "Pending Sender Ids" }),
    rejectedSenderIds: z.number({ message: "Rejected Sender Ids" }),
    suspendedSenderIds: z.number({ message: "Suspended Sender Ids" }),
    totalSenderIds: z.number({ message: "Total Sender Ids" }),
});

export type SenderIdStatsType = z.infer<typeof SenderIdStatsSchema>;

export const SenderIdStatsDetailSchema = ApiDetailsSchema(SenderIdStatsSchema);
export type SenderIdStatsDetailType = z.infer<typeof SenderIdStatsDetailSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<SenderIdStatsDetailType>(
        "/sms/senderId/stats",
        SenderIdStatsDetailSchema
    );
};

export const useGetSenderIdStats = (options?: FetchOptionsWithoutResource) => {
    const { ...fetchOptions } = options ?? {};

    const { data: senderIdStats, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/admin/sender-ids/overview/resources`,
    });

    return { isLoading, senderIdStats };
};
