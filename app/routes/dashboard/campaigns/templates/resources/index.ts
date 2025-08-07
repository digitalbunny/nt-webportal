import { ApiListSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { TimestampSchema } from "~/utils/zod-common";
import { z } from "zod";

export const TemplateSchema = TimestampSchema.extend({
    id: z.coerce.number({
        message: "id must be a number",
    }),
    message: NoneEmptyStringSchema("message must be a string"),
    title: NoneEmptyStringSchema("title must be a string"),
});

export type TypeTemplate = z.infer<typeof TemplateSchema>;

export const TemplateResponseSchema = ApiListSchema(TemplateSchema);
export type TypeTemplateResponse = z.infer<typeof TemplateResponseSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    //const queryParams = parseSearchParams(request.url);

    const response = await apiRequest.get<TypeTemplateResponse>(
        `/templates`,
        TemplateResponseSchema
        //queryParams
    );

    console.log(["=========templates"], response);
    return response;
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
