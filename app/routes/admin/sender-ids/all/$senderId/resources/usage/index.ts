import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { DateSchema } from "~/utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const SenderIdUsageSchema = z.object({
    date: DateSchema("date"),
    deliveredSms: z.number({ message: "deliveredSms must be a number" }),
    failedSms: z.number({ message: "failedSms must be a number" }),
    id: z.number({ message: "id must be a number" }),
    pendingSms: z.number({ message: "pendingSms must be a number" }),
    sentSms: z.number({ message: "sentSms must be a number" }),
    successRate: NoneEmptyStringSchema("successRate"),
    totalSms: z.number({ message: "totalSms must be a number" }),
});

export type SenderIdUsageType = z.infer<typeof SenderIdUsageSchema>;

export const SenderIdUsageListSchema = ApiListSchema(SenderIdUsageSchema);
export type SenderIdUsageListType = z.infer<typeof SenderIdUsageListSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const senderId = params.senderId;

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<SenderIdUsageListType>(
        `/sms/usage/stats/${senderId}`,
        SenderIdUsageListSchema,
        queryParams
    );
};

type SenderIdUsageOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetSenderIdUsageList = (options?: SenderIdUsageOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const { senderId } = useParams();

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: senderIdUsage, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/admin/sender-ids/all/${senderId}/resources/usage?${params}`,
    });

    return { isLoading, senderIdUsage };
};
