import { DateSchema, PaginatedListSchema } from "~/utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import {
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { faker } from "@faker-js/faker/locale/en";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const WBCampaignSchema = z.object({
    createdAt: DateSchema("created at"),
    id: PositiveNumberSchema,
    status: PositiveNumberSchema,
    title: NoneEmptyStringSchema("campaign title"),
});

export type WBCampaignType = z.infer<typeof WBCampaignSchema>;
export const WBCampaignSchemaList = PaginatedListSchema(WBCampaignSchema);
export type WBCampaignListType = z.infer<typeof WBCampaignSchemaList>;

export const WBCampaignListSample = (index: number) => ({
    createdAt: faker.date.recent().toISOString(),
    id: index,
    status: faker.number.int({ max: 2 }),
    title: faker.lorem.sentence(),
});

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.mockList<WBCampaignType>(
        WBCampaignListSample,
        WBCampaignSchemaList
    );
};

export const useGetWBCampaignList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { page, q, ...fetchOptions } = options ?? {};
    const { businessId } = useParams();

    const queryParams = serializeQueryParams({ page, q });
    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/whatsapp-business/${businessId}/campaigns/resources?${queryParams}`,
    });

    return {
        campaignList: data,
        isLoadingCampaigns: isLoading,
        ...rest,
    };
};
