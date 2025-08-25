import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { type LoaderFunctionArgs, useParams } from "react-router";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { BusinessSchema } from "~/routes/dashboard/whatsapp-business/resources";
import { z } from "zod";

export const BusinessDetailsResponseSchema = ApiDetailsSchema(BusinessSchema);
export type BusinessDetailsResponseType = z.infer<
    typeof BusinessDetailsResponseSchema
>;

export const sampleDetails = (
    businessId: number
): BusinessDetailsResponseType => {
    return {
        data: {
            companyName: "iPF Softwares",
            conversationCount: 10,
            createdAt: "2021-09-04",
            id: businessId,
            logo: "https://media.licdn.com/dms/image/v2/D4E0BAQEUjsyzkVUFuA/company-logo_200_200/company-logo_200_200/0/1726829818325/notifyafrica_logo?e=2147483647&v=beta&t=2eR9NRQjALzGt6gYhY-_6BV5-9PSQDgAcc3KrW17y1E",
            name: "Notify Africa",
            phoneNumber: "255673500253",
        },
    };
};

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);
    const businessId = Number(params.businessId);

    return await apiRequest.mockDetails<BusinessDetailsResponseType>(
        sampleDetails(businessId),
        BusinessDetailsResponseSchema
    );
    // return await apiRequest.get<BusinessDetailsResponseType>(
    //     `/business/${businessId}`,
    //     BusinessDetailsResponseSchema
    // );
};

export const useGetBusinessDetails = (
    options?: FetchOptionsWithoutResource
) => {
    const { ...fetchOptions } = options ?? {};

    const { businessId } = useParams();

    const { data, isLoading, ...rest } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/dashboard/whatsapp-business/${businessId}/resources`,
    });

    return {
        businessDetails: data,
        isLoadingBusinessDetails: isLoading,
        ...rest,
    };
};
