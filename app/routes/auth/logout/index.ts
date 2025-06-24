import { type ActionFunctionArgs } from "react-router";
import { auth } from "~/utils/singletons";

export const loader = async ({ request }: ActionFunctionArgs) => {
    return await auth.logoutAndRedirect(request);
};
