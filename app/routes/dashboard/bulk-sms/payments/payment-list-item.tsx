import { TableCell, TableRow } from "~/components/table-v2";
import Badge from "~/components/badge";
import LinkButton from "~/components/buttons/link-button";
import type { TypePayment } from "~/routes/dashboard/bulk-sms/payments/resources";

export type PaymentColumnItemProps = {
    payment: TypePayment;
};

const PaymentColumnItem = ({ payment }: PaymentColumnItemProps) => {
    return (
        <TableRow rowId={String(payment.id)}>
            <TableCell>{payment.referenceNumber}</TableCell>
            <TableCell>{payment.smsQuantity.toLocaleString()}</TableCell>
            <TableCell>{payment.amount.toLocaleString()}</TableCell>

            <TableCell>
                <Badge
                    intent={payment.status.intent}
                    className="rounded-xl py-1"
                >
                    {payment.status.label}
                </Badge>
            </TableCell>
            <TableCell>{new Date(payment.createdAt).toDateString()}</TableCell>
            <TableCell>
                <LinkButton
                    href={`${payment.id}`}
                    intent="ghost"
                    className="bg-secondary-700/10 hover:bg-secondary-700/20 gap-1.5 border-none px-3 py-2"
                >
                    View Payment
                </LinkButton>
            </TableCell>
        </TableRow>
    );
};

export default PaymentColumnItem;
