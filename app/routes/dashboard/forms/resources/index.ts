import { DateSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import {
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const FormSchema = z.object({
    createdAt: DateSchema("created at"),
    id: PositiveNumberSchema,
    name: NoneEmptyStringSchema("business name"),
    submissions: z.coerce.number({
        message: "submissions count must be a number",
    }),
    thumbnail: NoneEmptyStringSchema("thumbnail").optional(),
    visitors: z.coerce.number({
        message: "visitors count must be a number",
    }),
});

export type FormType = z.infer<typeof FormSchema>;
export const FormListSchema = PaginatedListSchema(FormSchema);
export type FormListType = z.infer<typeof FormListSchema>;

export const sampleFormList: FormListType = {
    data: [
        {
            createdAt: "2021-08-21",
            id: 3,
            name: "Subscription Form",
            submissions: 124,
            thumbnail: "https://placehold.net/5.png",
            visitors: 35,
        },
        {
            createdAt: "2021-08-21",
            id: 3,
            name: "Subscription Form",
            submissions: 132,
            thumbnail: "https://placehold.net/5.png",
            visitors: 45,
        },
        {
            createdAt: "2021-08-21",
            id: 3,
            name: "Nexus",
            submissions: 128,
            thumbnail: "https://placehold.net/5.png",
            visitors: 121,
        },
    ],
    pagination: {
        perPage: 1,
        total: 1,
    },
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return apiRequest.mockDetails<FormListType>(sampleFormList, FormListSchema);
    // return apiRequest.get<FormListType>(
    //     "/whatsapp/businesses",
    //     FormListSchema
    // );
};

export const useGetFormsList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { page, q, ...fetchOptions } = options || {};
    const queryParams = serializeQueryParams({ page, q });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/forms/resources?${queryParams}`,
    });

    return {
        formsList: data,
        isLoadingForms: isLoading,
        ...rest,
    };
};
