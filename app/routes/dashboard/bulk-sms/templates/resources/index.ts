import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ListSchema, TimestampSchema } from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const TemplateSchema = TimestampSchema.extend({
    id: z.coerce.number({
        message: "id must be a number",
    }),
    message: NoneEmptyStringSchema("message"),
    title: NoneEmptyStringSchema("title"),
});

export type TypeTemplate = z.infer<typeof TemplateSchema>;
export const TemplateListSchema = ListSchema(TemplateSchema);

export type TypeTemplateList = z.infer<typeof TemplateListSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeTemplateList>(
        "/templates/list",
        TemplateListSchema,
        queryParams
    );
};

export type TemplateOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetTemplates = (options?: TemplateOptions) => {
    const { q, page, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        q,
    });

    return useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/templates/resources?${params}`,
    });
};
