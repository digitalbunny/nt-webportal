import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { SenderIdSchema } from "~/routes/dashboard/bulk-sms/sender-ids/resources";
import { z } from "zod";

export const SenderIdDetailsSchema = ApiDetailsSchema(SenderIdSchema);
export type SenderIdDetailsType = z.infer<typeof SenderIdDetailsSchema>;

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const senderId = params.senderId;

    return await apiRequest.get<SenderIdDetailsType>(
        `/sms/sender-ids/${senderId}`,
        SenderIdDetailsSchema
    );
};

export const useGetSenderIdDetails = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const { senderId } = useParams();

    const { data: senderIdDetails, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/admin/sender-ids/all/${senderId}/resources`,
    });

    return { isLoading, senderIdDetails };
};
