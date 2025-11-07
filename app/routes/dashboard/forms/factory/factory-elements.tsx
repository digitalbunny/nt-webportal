import { cn } from "~/utils";
import DragElement from "~/components/drag-and-drop/drag-element";
import { FormElementList } from "~/components/form-builder/common";


const FactoryElements = () => {
    return (
        <ul className="grid gap-2">
            {FormElementList.map((item, index) => (
                <li key={index}>
                    <DragElement
                        className={cn(
                            "bg-white border border-gray-200 rounded-md py-2 pr-4 pl-2",
                            "w-full focus:border-gray-300 focus:outline-none",
                            "text-start text-xs font-medium shadow-xs shadow-gray-100"
                        )}
                        id={`${item.id}`}
                    >
                        <div className="flex items-center text-zinc-500 gap-2">
                            {item.icon}
                            <span>{item.label}</span>
                        </div>
                    </DragElement>
                </li>
            ))}
        </ul>
    );
};

export default FactoryElements;
