import React from "react";

const Disclaimer = () => {
    return (
        <div className={"flex flex-col gap-2"}>
            <h1 className={"text-sm font-semibold"}>Disclaimer:</h1>
            <p className={"text-sm text-gray-500"}>
                After the user pays through bank. Should be instructed to call{" "}
                <span className={"font-bold"}>0759818157</span> for payments
                confirmations. Informing the user that only money above{" "}
                <span className={"font-bold"}>TZS 100,000</span> are paid via
                bank.
            </p>
        </div>
    );
};

export default Disclaimer;
