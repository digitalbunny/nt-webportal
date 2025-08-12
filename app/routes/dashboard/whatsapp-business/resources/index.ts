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

export const BusinessSchema = z.object({
    companyName: NoneEmptyStringSchema("company name"),
    conversationCount: z.coerce.number({
        message: "conversation count must be a number",
    }),
    createdAt: DateSchema("created at"),
    id: PositiveNumberSchema,
    logo: NoneEmptyStringSchema("logo").optional(),
    name: NoneEmptyStringSchema("business name"),
    phoneNumber: NoneEmptyStringSchema("phone number"),
});

export type BusinessType = z.infer<typeof BusinessSchema>;
export const BusinessListSchema = PaginatedListSchema(BusinessSchema);
export type BusinessListType = z.infer<typeof BusinessListSchema>;

export const sampleBusinessList: BusinessListType = {
    data: [
        {
            companyName: "iPF Softwares",
            conversationCount: 10,
            createdAt: "2021-09-04",
            id: 1,
            logo: "https://media.licdn.com/dms/image/v2/D4E0BAQEUjsyzkVUFuA/company-logo_200_200/company-logo_200_200/0/1726829818325/notifyafrica_logo?e=2147483647&v=beta&t=2eR9NRQjALzGt6gYhY-_6BV5-9PSQDgAcc3KrW17y1E",
            name: "Notify Africa",
            phoneNumber: "255673500253",
        },
        {
            companyName: "iPF Softwares",
            conversationCount: 4,
            createdAt: "2021-09-01",
            id: 2,
            logo: "/biashara-plus-logo.png",
            name: "Biashara Plus",
            phoneNumber: "255673500243",
        },
        {
            companyName: "iPF Softwares",
            conversationCount: 10,
            createdAt: "2021-08-21",
            id: 3,
            name: "Nexus",
            phoneNumber: "255673500213",
        },
    ],
    pagination: {
        per_page: 1,
        total: 1,
    },
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return apiRequest.mockDetails<BusinessListType>(
        sampleBusinessList,
        BusinessListSchema
    );
    // return apiRequest.get<BusinessListType>(
    //     "/whatsapp/businesses",
    //     BusinessListSchema
    // );
};

export const useGetBusinessList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { page, q, ...fetchOptions } = options || {};
    const queryParams = serializeQueryParams({ page, q });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/whatsapp-business/resources?${queryParams}`,
    });

    return {
        businessList: data,
        isLoadingBusinesses: isLoading,
        ...rest,
    };
};
