import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ListSchema, TimestampSchema } from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const SmsRateSchema = TimestampSchema.extend({
    id: z.coerce.number({ message: "id must be a number" }),
    max_sms: z.coerce.number({ message: "max sms must be a number" }),
    min_sms: z.coerce.number({ message: "min sms must be a number" }),
    price: z.coerce.number({ message: "price must be a number" }),
    scheme_id: z.coerce.number({ message: "scheme id must be a number" }),
});

export type TypeSmsRate = z.infer<typeof SmsRateSchema>;

export const SmsRateResponseSchema = ListSchema(SmsRateSchema);
export type TypeSmsRateResponse = z.infer<typeof SmsRateResponseSchema>;

// --------------------------------------------------

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeSmsRateResponse>(
        `/schemes/pricing/list/${queryParams.schemeId ?? 1}`,
        SmsRateResponseSchema,
        queryParams
    );
};

// --------------------------------------------------

export type SmsRateOptions = QueryOptions & {
    schemeId?: string;
};

type UseGetSmsRateOptions = SmsRateOptions & FetchOptionsWithoutResource;

export const useGetSmsRates = (options?: UseGetSmsRateOptions) => {
    const { q, page, schemeId, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
        schemeId,
    });

    const { data: rates, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/admin/settings/sms-rates/resources?${params}`,
    });

    return { isLoading, rates };
};
