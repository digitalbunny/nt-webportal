import { TableCell, TableRow } from "~/components/table-v2";
import BasicButton from "~/components/buttons/basic-button";
import type { TypeSmsRate } from "~/routes/admin/settings/sms-rates/resources";
import { useNavigate } from "react-router";

export type RateColumnItemProps = {
    rate: TypeSmsRate;
};

const RateColumnItem = ({ rate }: RateColumnItemProps) => {
    const navigate = useNavigate();

    const handleView = () =>
        navigate(`${rate.id}/edit`, {
            state: rate,
        });

    return (
        <TableRow rowId={String(rate.id)}>
            <TableCell>{rate.id}</TableCell>
            <TableCell>
                {rate.min_sms} - {rate.max_sms}
            </TableCell>
            <TableCell>{rate.price.toLocaleString()}</TableCell>
            <TableCell>{new Date(rate.updated_at).toDateString()}</TableCell>
            <TableCell>
                <div className="flex gap-2">
                    <BasicButton
                        onClick={handleView}
                        intent="ghost"
                        className="gap-1.5 border-none bg-blue-700/10 px-3 py-2 text-blue-600 hover:bg-blue-700/20"
                    >
                        Edit
                    </BasicButton>
                    <BasicButton
                        intent="ghost"
                        className="bg-secondary-700/10 hover:bg-secondary-700/20 gap-1.5 border-none px-3 py-2 text-red-600"
                    >
                        Delete
                    </BasicButton>
                </div>
            </TableCell>
        </TableRow>
    );
};

export default RateColumnItem;
