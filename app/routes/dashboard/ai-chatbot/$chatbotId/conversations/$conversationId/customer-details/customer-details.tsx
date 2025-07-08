import Avatar from "~/components/avatar";
import React from "react";

const CustomerDetails = () => {
    return (
        <div
            className={
                "flex flex-col items-center justify-center border-b border-gray-200 py-4"
            }
        >
            <Avatar name={"John Doe"} size={54} />
            <h1 className={"my-2 text-lg font-medium"}>Visitor 1234</h1>
            <div className={"text-secondary-500 space-y-1"}>
                <p className={"text-sm underline"}>Add name</p>
                <p className={"text-sm underline"}>Add email</p>
            </div>
        </div>
    );
};

export default CustomerDetails;
