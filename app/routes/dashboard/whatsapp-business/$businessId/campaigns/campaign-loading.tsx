import { TableBody, TableCell, TableRow } from "~/components/table-v2";
import { SkeletonLoader } from "~/components/loaders";

const CampaignLoading = () => {
    return (
        <TableBody>
            {[...Array(10)].map((_, i) => (
                <TableRow rowId={i.toString()} key={i}>
                    {[...Array(3)].map((_, j) => (
                        <TableCell key={j}>
                            <SkeletonLoader />
                        </TableCell>
                    ))}
                    <TableCell className={"flex gap-2"}>
                        <SkeletonLoader className={"size-5"} />
                        <SkeletonLoader className={"size-5"} />
                        <SkeletonLoader className={"size-5"} />
                    </TableCell>
                </TableRow>
            ))}
        </TableBody>
    );
};

export default CampaignLoading;
