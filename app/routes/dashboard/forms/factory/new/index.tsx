import BasicButton from "~/components/buttons/basic-button";
import Card from "~/components/card";
import DndContainer from "~/components/drag-and-drop/dnd-container";
import FactoryCanvas from "~/routes/dashboard/forms/factory/factory-canvas";
import FactoryElements from "~/routes/dashboard/forms/factory/factory-elements";
import { FormElementList } from "~/components/form-builder/common";
import { type FormElementOption } from "~/components/form-builder/types";
import LinkButton from "~/components/buttons/link-button";
import { Outlet } from "react-router";
import SearchBox from "~/components/search-box";
import { useFormBuilder } from "~/components/form-builder/provider/context";


const FormFactory = () => {
    const uniqueId = "form-factory" as const;

    const { createElement } = useFormBuilder()

    return (
        <div className="h-screen space-y-8 overflow-auto p-8">
            <Outlet />
            <header className="flex items-center justify-between gap-4">
                <LinkButton href="/dashboard/forms" intent={"ghost"}>
                    Back to forms
                </LinkButton>
                <div className="flex items-center gap-2">
                    <BasicButton intent={"ghost"}>Cancel</BasicButton>
                    <BasicButton intent={"primary"}>Continue</BasicButton>
                </div>
            </header>

            <DndContainer<FormElementOption> 
                id={uniqueId} 
                collection={FormElementList} 
                onDrop={(val) => createElement(val)}
                allowDuplicates
            >
                <div className="flex h-[80vh] items-start gap-4">
                    <Card className="min-h-full w-1/5 space-y-8 p-4">
                        <h3 className="text-primary-800 text-sm font-semibold">
                            Input Properties
                        </h3>
                        <SearchBox className="w-full" />

                        <FactoryElements></FactoryElements>
                    </Card>

                    <FactoryCanvas
                        className="bg-primary-50 min-h-full w-4/5 rounded-xl p-4"
                        id={uniqueId}
                    ></FactoryCanvas>
                </div>
            </DndContainer>
        </div>
    );
};

export default FormFactory;
