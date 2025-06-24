import { TableBody, TableCell, TableRow } from "~/components/table-v2";
import { SkeletonLoader } from "~/components/loaders";

const SenderIdRequestLoader = () => {
    return (
        <TableBody>
            {[...Array(10)].map((_, i) => (
                <TableRow rowId={i.toString()} key={i}>
                    {[...Array(5)].map((_, j) => (
                        <TableCell key={j}>
                            <SkeletonLoader />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    );
};

export default SenderIdRequestLoader;
