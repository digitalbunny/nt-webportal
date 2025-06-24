import type { FC, ReactNode } from "react";
import { AccessControlProvider } from "r3-utils/access-control";
import AppProvider from "~/providers/app-provider";
import type { UserType } from "~/api/auth/schemas";

const generateUserAccessControlConfig = (authUser?: UserType) => {
    return {
        userAttributes: {
            role_id: authUser?.role_id,
        },
        userPermissions: [],
        userRoles: [],
    };
};

const AuthLayout: FC<{
    children: ReactNode;
    authUser?: UserType;
}> = ({ children, authUser }) => {
    const accessControlConfig = generateUserAccessControlConfig(authUser);

    return (
        <AppProvider authUser={authUser}>
            <AccessControlProvider accessControlConfig={accessControlConfig}>
                {children}
            </AccessControlProvider>
        </AppProvider>
    );
};

export default AuthLayout;
