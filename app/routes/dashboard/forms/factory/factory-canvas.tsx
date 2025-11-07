import { type FormElementOption, FormElementTypeEnum, FormFieldFactory } from "~/components/form-builder/types";
import DropContainer from "~/components/drag-and-drop/drop-container";
import FieldElementItem from "~/routes/dashboard/forms/factory/field-element-item";
import { FolderSearchIcon } from "~/components/icons";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useFormBuilder } from "~/components/form-builder/provider/context";
import { useNotifyDnd } from "~/components/drag-and-drop/context";


type FactoryCanvasProps = {
    id: string;
    className?: string;
};

const FactoryCanvas = ({ className, id }: FactoryCanvasProps) => {
    const { droppedElements } = useNotifyDnd<FormElementOption>();
    const { elementList } = useFormBuilder();

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no form elements at the moment.
        This section will populate after you drag and drop element in this area.`,
        noDataTitle: "No Elements Available!",
        shouldShow: droppedElements.length == 0,
    });

    console.log('------- element instances --------');
    console.log(elementList);
    console.log('------- dropped items --------');
    console.log(droppedElements);

    return (
        <DropContainer id={id} className={className}>
            <EmptyState className="h-[36rem]" />
            <ul className="mx-auto w-full md:max-w-md space-y-3">
                {elementList.map((el, index) => (
                    <li className="relative" key={index}>
                        {
                            el.elementType == FormElementTypeEnum.WIDGET ? (
                                <p>widget</p>
                            ) : (
                                <FieldElementItem 
                                    droppedItem={droppedElements[index]} 
                                    field={el as FormFieldFactory} 
                                />
                            )
                        }
                    </li>
                ))}
            </ul>
        </DropContainer>
    );
};

export default FactoryCanvas;
