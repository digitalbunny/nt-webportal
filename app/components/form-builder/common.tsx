import { 
    ArrowUpTrayIcon,
    Bars2Icon,
    Bars4Icon,
    CalendarDaysIcon, 
    ClockIcon, 
    HashtagIcon, 
    ListBulletIcon, 
    QueueListIcon, 
    ShieldCheckIcon, 
} from "@heroicons/react/24/outline";
import {
    FieldTypeEnum,
    type FormElementOption,
    FormElementTypeEnum,
} from "~/components/form-builder/types";


export const FormElementList: FormElementOption[] = [
    {
        icon: <HashtagIcon className="size-4" strokeWidth={2} />,
        id: "01",
        label: "Header",
        type: FormElementTypeEnum.WIDGET,  
    },
    {
        icon: <HashtagIcon className="size-4" strokeWidth={2} />,
        id: "02",
        label: "Paragraph",
        type: FormElementTypeEnum.WIDGET,
    },
    {
        fieldType: FieldTypeEnum.VARCHAR,
        icon: <Bars2Icon className="size-4" strokeWidth={2} />,
        id: "03",
        label: "Short Text",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.TEXT,
        icon: <Bars4Icon className="size-4" strokeWidth={2} />,
        id: "04",
        label: "Long Text",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.NUMBER,
        icon: <HashtagIcon className="size-4" strokeWidth={2} />,
        id: "05",
        label: "Number",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.DATE,
        icon: <CalendarDaysIcon className="size-4" strokeWidth={2} />,
        id: "06",
        label: "Date",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.TIME,
        icon: <ClockIcon className="size-4" strokeWidth={2} />,
        id: "07",
        label: "Time",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.SELECT,
        icon: <ListBulletIcon className="size-4" strokeWidth={2} />,
        id: "08",
        label: "Radio Group",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.SELECT,
        icon: <QueueListIcon className="size-4" strokeWidth={2} />,
        id: "09",
        label: "Select",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.FILE,
        icon: <ArrowUpTrayIcon className="size-4" strokeWidth={2} />,
        id: "10",
        label: "File",
        type: FormElementTypeEnum.FIELD,
    },
    {
        fieldType: FieldTypeEnum.HIDDEN,
        icon: <ShieldCheckIcon className="size-4" strokeWidth={2} />,
        id: "11",
        label: "Captcha",
        type: FormElementTypeEnum.WIDGET,
    },
];
