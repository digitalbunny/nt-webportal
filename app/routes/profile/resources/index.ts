import { ApiDetailsSchema, NoneEmptyStringSchema } from "r3-utils/zod-common";
import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { z } from "zod";

export const ProfileSchema = z.object({
    address: NoneEmptyStringSchema("address").optional(),
    companyAddress: z
        .string({ message: "company address required" })
        .optional(),
    companyEmail: z.string({ message: "company email required" }).optional(),
    companyName: z.string({ message: "company name required" }).optional(),
    companyPhone: z.string({ message: "company phone required" }).optional(),
    email: NoneEmptyStringSchema("email"),
    fullName: NoneEmptyStringSchema("full name"),
    id: z.coerce.number({ message: "id must be a number" }),
    phone: NoneEmptyStringSchema("phone"),
    profileImage: z
        .string({ message: "profile image at must be a string" })
        .optional(),
    tinNumber: z.string({ message: "tin is required" }).optional(),
    vatNumber: z.string({ message: "vrn required" }).optional(),
});

export type TypeProfile = z.infer<typeof ProfileSchema>;

export const ProfileResponseSchema = ApiDetailsSchema(ProfileSchema);

export type TypeProfileResponse = z.infer<typeof ProfileResponseSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    const response = await apiRequest.get<TypeProfileResponse>(
        `/users/me`,
        ProfileResponseSchema
    );

    console.log(response);
    return response;
};

export type ProfileOptions = FetchOptionsWithoutResource;

export const useGetProfile = (options?: ProfileOptions) => {
    const { ...fetchOptions } = options ?? {};

    const { data: profile, isLoading } = useFetch<typeof loader>({
        ...fetchOptions,
        resource: `/profile/resources`,
    });

    return { isLoading, profile };
};
