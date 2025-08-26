import { type FetchOptionsWithoutResource, useFetch } from "r3-utils/cache";
import { ApiDetailsSchema } from "r3-utils/zod-common";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import type { LoaderFunctionArgs } from "react-router";
import { UserSchema } from "~/api/auth/schemas";
import { z } from "zod";

export const UserDetailSchema = z.object({
    company_address: z
        .string({ message: "company address required" })
        .optional(),
    company_name: z.string({ message: "company name required" }).optional(),
    id: z.coerce.number({ message: "user id is required" }),
    tin: z.string({ message: "tin is required" }).optional(),
    user_id: z.coerce.number({ message: "user id is required" }),
    vrn: z.string({ message: "vrn required" }).optional(),
});

export const ProfileSchema = UserSchema.extend({
    user_detail: UserDetailSchema.optional(),
});

export type TypeProfile = z.infer<typeof ProfileSchema>;

export const ProfileResponseSchema = ApiDetailsSchema(ProfileSchema);

export type TypeProfileResponse = z.infer<typeof ProfileResponseSchema>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.get<TypeProfileResponse>(
        `/users/me`,
        //ProfileResponseSchema
        z.any()
    );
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
