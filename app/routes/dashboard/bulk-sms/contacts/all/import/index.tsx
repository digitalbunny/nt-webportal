import { type ActionFunctionArgs, Link } from "react-router";
import useManageContactImportForm, {
    type TypeContactImportForm,
} from "~/routes/dashboard/bulk-sms/contacts/all/import/useManageContactImportForm";
import { useNavigationState, useSubmitData } from "r3-utils/hooks";
import { ApiRequest } from "~/utils/api-request/api-request.server";
import { DragAndDropFileInput } from "~/components/form-controls/file-input/drag-&-drop-file-input-field";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import { getFileSize } from "~/utils";
import Modal from "~/components/modal";
import { ModalFormError } from "~/components/modal/modal-form-error";
import renderFormField from "~/utils/render-form-field";
import { toast } from "sonner";
import { useGetContactGroups } from "~/routes/dashboard/bulk-sms/contacts/groups/resources";
import useRouteModal from "~/hooks/useRouteModal";
import { useState } from "react";

export const action = async ({ request }: ActionFunctionArgs) => {
    const apiRequest = await ApiRequest.init(request);

    return await apiRequest.post("/contacts/import", {
        isFormData: true,
        onErrorRedirectUrl: "/dashboard/bulk-sms/contacts/import",
        onSuccessRedirectUrl: "/dashboard/bulk-sms/contacts/all",
        successMessage: "Successfully uploaded a contact",
    });
};

const ContactImportForm = () => {
    const submit = useSubmitData();

    const { open, closeModal } = useRouteModal();
    const { isSubmitting } = useNavigationState();
    const { groups } = useGetContactGroups();
    const { handleSubmit, fields } = useManageContactImportForm({
        contactGroups: groups?.data ?? [],
    });
    const [excelFile, setExcelFile] = useState<File | undefined>(undefined);

    const handleFileChange = (file: File) => {
        const [unit, size] = getFileSize(file);

        if (unit === "MB" && size > 5)
            return toast.error(`Size should be less than 5 MB!`);

        return setExcelFile(file);
    };

    const onSubmit = (value: TypeContactImportForm) => {
        const formData = new FormData();

        formData.append("skip_duplicates", `${value.skip_duplicates ? 1 : 0}`);
        if (value.group_id) formData.append("group_id", String(value.group_id));

        if (excelFile) {
            formData.append("file", excelFile);
            submit(formData, { encType: "multipart/form-data" });
        }
    };

    return (
        <Modal isOpen={open} onClose={closeModal}>
            <Modal.Panel
                as={"form"}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full md:max-w-md"
            >
                <Modal.Head
                    title="Import Contacts"
                    description=""
                    onClose={closeModal}
                >
                    <p className="text-xs text-gray-500">Step 1 of 2</p>
                </Modal.Head>

                <Modal.Content className="space-y-5">
                    <ModalFormError />
                    <div className="flex flex-col space-y-4">
                        <DragAndDropFileInput
                            accept=".csv, .xls, .xlsx"
                            placeholder={"Accepted file types: XLS or XLSX"}
                            onChange={handleFileChange}
                            fileCardOption="large"
                        />

                        <div className="flex justify-end">
                            <Link
                                to={"/docs/contact-import.xlsx"}
                                target="_blank"
                                rel="noreferrer"
                                className="text-secondary-600 text-xs font-medium"
                                download={true}
                            >
                                Download Sample File
                            </Link>
                        </div>

                        {groups?.data && groups.data.length > 0 ? (
                            fields.map((field, index) => (
                                <div key={index}>{renderFormField(field)}</div>
                            ))
                        ) : (
                            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                                <p className="text-center text-sm text-gray-700">
                                    No groups available. Please{" "}
                                    <Link
                                        to="/dashboard/bulk-sms/contacts/groups/new"
                                        className="font-medium text-blue-600 underline hover:text-blue-800"
                                    >
                                        create a group
                                    </Link>{" "}
                                    first to organize your contacts.
                                </p>
                            </div>
                        )}
                    </div>
                </Modal.Content>
                <Modal.Footer
                    submitLabel="Import"
                    isSubmitting={isSubmitting}
                    onCancel={closeModal}
                />
            </Modal.Panel>
        </Modal>
    );
};

export default ContactImportForm;

export const ErrorBoundary = () => {
    return (
        <GeneralErrorBoundary
            className={"h-auto w-full rounded-xl px-10 py-4"}
        />
    );
};
