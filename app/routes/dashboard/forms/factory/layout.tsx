import FormBuilderProvider from "~/components/form-builder/provider";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { Outlet } from "react-router";


const FactoryLayout = () => {

    return (
        <FormBuilderProvider>
            <Outlet />
        </FormBuilderProvider>
    );
};

export default FactoryLayout;

export const ErrorBoundary = () => <GeneralErrorBoundary />;