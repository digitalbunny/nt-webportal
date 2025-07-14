import React from "react";

const Disclaimer = () => {
    return (
        <div className={"flex flex-col gap-2"}>
            <h1 className={"text-sm font-semibold"}>
                Payment Confirmation Notice:
            </h1>
            <p className={"text-sm text-gray-500"}>
                If you have made a payment via bank transfer, please call <br />
                <span className={"font-bold"}>0759 818 157</span> to confirm
                your payment.
                <br />
                <span className={"font-bold"}>Note:</span> Bank payments are
                only accepted for amounts above <br />
                <span className={"font-bold"}>TZS 100,000.</span>
            </p>
        </div>
    );
};

export default Disclaimer;
