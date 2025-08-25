import {
    ApiListSchema,
    NoneEmptyStringSchema,
    PositiveNumberSchema,
} from "r3-utils/zod-common";
import {
    ApiRequest,
    HttpClientType,
} from "~/utils/api-request/api-request.server";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import type { QueryOptions } from "~/types";
import { serializeQueryParams } from "r3-utils/utils";
import { z } from "zod";

export const TextSchema = z.object({
    id: PositiveNumberSchema,
    text: NoneEmptyStringSchema("text"),
});

export type TextType = z.infer<typeof TextSchema>;

export const TextListSchema = ApiListSchema(TextSchema);
export type TextList = z.infer<typeof TextListSchema>;

const textListGenerator = (index: number) => {
    return {
        id: index + 1,
        text: "Elina the bot",
    };
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request, HttpClientType.AI);

    //const queryParams = parseSearchParams(request.url);

    return await apiRequest.mockList<TextType>(
        textListGenerator,
        TextListSchema
    );
};

export const useGetTextList = (
    options?: QueryOptions & FetchOptionsWithoutResource
) => {
    const { q, page, sortBy, sortOrder, ...fetchOptions } = options || {};

    const chatbotId = useParams();

    const params = serializeQueryParams({
        page,
        q,
        sortBy,
        sortOrder,
    });

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/ai-chatbot/${chatbotId}/training-data/texts/resources?${params}`,
    });

    return {
        isLoadingTexts: isLoading,
        textList: data,
        ...rest,
    };
};
