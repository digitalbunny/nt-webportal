import { flatRoutes } from "remix-flat-routes";
import { remixConfigRoutes } from "@react-router/remix-config-routes-adapter";

const routes = remixConfigRoutes((defineRoutes) => {
    return flatRoutes("routes", defineRoutes);
});

export default routes;
