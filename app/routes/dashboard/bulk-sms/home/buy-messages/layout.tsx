import { BuyMessagesProvider } from "~/routes/dashboard/bulk-sms/home/buy-messages/use-buy-messages";
import { Outlet } from "react-router";

const BuyMessagesLayout = () => {
    return (
        <BuyMessagesProvider>
            <Outlet />
        </BuyMessagesProvider>
    );
};

export default BuyMessagesLayout;
