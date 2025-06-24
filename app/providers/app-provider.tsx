// import {
//     AccessControlProvider,
//     generateUserAccessControlConfig,
// } from "r3-utils/access-control";
import { createContext, type FC, type ReactNode, useContext } from "react";
import type { UserType } from "~/api/auth/schemas";

interface AppContextType {
    authUser?: UserType | undefined;
}

export interface AppContextProps extends AppContextType {
    children: ReactNode;
}

const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp should be used inside AppProvider ");
    return context;
};

/**
 *  Retrieves the current organization's currency label from the authenticated user.
 *
 *  @return  The current organization's currency.
 */

const AppProvider: FC<AppContextProps> = ({ authUser, children }) => {
    // const accessControlConfig =
    //     generateUserAccessControlConfig<UserType>(authUser);

    return (
        <AppContext.Provider value={{ authUser }}>
            {/* <AccessControlProvider accessControlConfig={accessControlConfig}> */}
            {children}
            {/* </AccessControlProvider> */}
        </AppContext.Provider>
    );
};

export default AppProvider;
