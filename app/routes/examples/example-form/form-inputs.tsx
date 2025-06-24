import useManageFormInputs, {
    type FormInputProps,
} from "~/routes/examples/example-form/manage-form-inputs";
import BasicButton from "~/components/buttons/basic-button";
// import { ComboboxInput } from "~/components/form-controls/combobox-input/combobox-input";
import { Fragment } from "react";
import renderFormField from "~/utils/render-form-field";

const FormInputComponents = () => {
    const { fields, handleSubmit } = useManageFormInputs();

    const onSubmit = (formData: FormInputProps) => {
        console.log(formData);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className={"flex flex-col gap-4 p-4"}>
                <small className={"text-primary-900 font-medium italic"}>
                    Form Input Fields
                </small>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 xl:grid-cols-4">
                    {fields.map((field) => (
                        <Fragment key={field.name}>
                            {renderFormField(field)}
                        </Fragment>
                    ))}

                    {/* <ComboboxInput
                        placeholder="Default combobox"
                        control={control}
                        name="combobox"
                        options={[
                            {
                                label: "Option 1",
                                value: "option1",
                            },

                            {
                                label: "Option 2",
                                value: "option3",
                            },
                        ]}
                    />
                    <ComboboxInput
                        placeholder="Default multiselect combobox"
                        control={control}
                        name="comboboxMultiSelect"
                        multiselect
                        options={[
                            {
                                label: "lonjsnjsnjsn Option 1 ",
                                value: "option1",
                            },

                            {
                                label: "Option 2",
                                value: "option3",
                            },
                            {
                                label: "Option 8",
                                value: "option4",
                            },
                            {
                                label: "Option 6",
                                value: "option6",
                            },
                        ]}
                    /> */}
                </div>

                <div className="flex items-center justify-end gap-6">
                    <BasicButton intent="secondary" type={"button"}>
                        Cancel
                    </BasicButton>
                    <BasicButton intent="primary">Submit Form</BasicButton>
                </div>
            </div>
        </form>
    );
};

export default FormInputComponents;
