import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ListSchema, TimestampSchema } from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const PricingSchemeSchema = TimestampSchema.extend({
    id: z.coerce.number({
        message: "id must be a number",
    }),
    name: NoneEmptyStringSchema("name"),
});

export type TypePricingScheme = z.infer<typeof PricingSchemeSchema>;

export const PricingSchemeResponseSchema = ListSchema(PricingSchemeSchema);
export type TypePricingSchemeResponse = z.infer<
    typeof PricingSchemeResponseSchema
>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypePricingSchemeResponse>(
        `/schemes/list`,
        PricingSchemeResponseSchema,
        queryParams
    );
};

type useGetPricingSchemeOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetPricingSchemes = (options?: useGetPricingSchemeOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    const { data: schemes, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/admin/settings/schemes/resources?${params}`,
    });

    return { isLoading, schemes };
};
