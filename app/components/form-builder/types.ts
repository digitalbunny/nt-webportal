import type { DraggableElement } from "~/components/drag-and-drop/types";
import type { ReactNode } from "react";


export enum FormElementTypeEnum {
    FIELD = 1,
    WIDGET = 2
}

export enum WidgetTypeEnum {
    HEADER = "HEADER",
    PARAGRAPH = "PARAGRAPH",
}

export enum FieldTypeEnum {
    VARCHAR = "VARCHAR",
    TEXT = "TEXT",
    NUMBER = "NUMBER",
    DATE = "DATE",
    TIME = "TIME",
    SELECT = "SELECT", // dropdown or radio or checkbox
    RANGE = "RANGE",
    FILE = "FILE",
    URL = "URL",
    PHONE = "PHONE",
    HIDDEN = "HIDDEN"
}

export enum TextTypeEnum {
    TEXT = 1,
    EMAIL = 2,
    PASSWORD = 3,
    URL = 4,
    PHONE = 5
}

export type Choice = {
    label: string
    value: string | number
}

export type FormElementOption = DraggableElement & {
    label: string;
    type: FormElementTypeEnum;
    fieldType?: FieldTypeEnum;
    icon: ReactNode;
}

abstract class FormElement {
    protected id: string;
    protected name: string
    public elementType: number;

    constructor(name: string, elementType: FormElementTypeEnum) {
        this.id = Math.random().toString(36).substring(2, 10).toUpperCase();
        this.name = name;
        this.elementType = elementType;
    }

    abstract fromJson(json: Record<string, unknown>): void

    public getId(): string {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }
}

// Concrete Classes for Field and Widget
export class FormFieldFactory extends FormElement {
    public label?: string;
    public helpText?: string;
    public required: boolean;
    public fieldType: string;

    constructor(
        name: string, 
        fieldType: FieldTypeEnum, 
    ) {
        super(name, FormElementTypeEnum.FIELD);
        this.required = false;
        this.fieldType = fieldType;
    }

    public repr() {
        return `${this.id} ---- Name: ${this.name} ---- Label: ${this.label} --- Type: ${this.fieldType}`
    }

    public fromJson(json: Record<string, unknown>) {
        console.log(json)
    }
}

export class FormWidgetFactory extends FormElement {
    public widgetType?: WidgetTypeEnum;

    constructor(name: string) {
        super(name, FormElementTypeEnum.WIDGET);
    }

    public repr() {
        return `Widget: ${this.id} ---- Field: ${this.name}`
    }

    public fromJson(json: Record<string, unknown>) {
        console.log(json)
    }
}

export type Element = FormFieldFactory | FormWidgetFactory;
