import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ListSchema, TimestampSchema } from "~/utils/zod-common";
import { parseSearchParams, serializeQueryParams } from "r3-utils/utils";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { NoneEmptyStringSchema } from "r3-utils/zod-common";
import type { QueryOptions } from "~/types";
import { z } from "zod";

export const TemplateSchema = TimestampSchema.extend({
    added_by: z.coerce.number({
        message: "added_by must be a number",
    }),
    id: z.coerce.number({
        message: "id must be a number",
    }),
    message: NoneEmptyStringSchema("message must be a string"),
    title: NoneEmptyStringSchema("title must be a string"),
});

export type TypeTemplate = z.infer<typeof TemplateSchema>;

export const TemplateResponseSchema = ListSchema(TemplateSchema);
export type TypeTemplateResponse = z.infer<typeof TemplateResponseSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const queryParams = parseSearchParams(request.url);

    return await apiRequest.get<TypeTemplateResponse>(
        `/templates/list`,
        TemplateResponseSchema,
        queryParams
    );
};

export type useGetTemplateOptions = QueryOptions & FetchOptionsWithoutResource;

export const useGetTemplates = (options?: useGetTemplateOptions) => {
    const { q, page, page_size, ...fetchOptions } = options ?? {};

    const params = serializeQueryParams({
        page,
        page_size,
        q,
    });

    const { data: templates, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/campaigns/templates/resources?${params}`,
    });
    return { isLoading, templates };
};
