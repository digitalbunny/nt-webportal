import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type ExampleTableDataType,
    SampleUsers,
} from "~/routes/examples/example-table/example-data";
import TableListItem from "~/routes/examples/example-table/table-list-item";

const columnHeaders: ColumnHeader[] = [
    { id: "id", label: "ID" },
    { id: "user", label: "Full Name" },
    { id: "email", label: "Email" },
    { id: "phone", label: "Phone Number" },
    { id: "status", label: "Status" },
    { id: "actions", label: "" },
];

const TableComponentExample = () => {
    const Table = createTable<ExampleTableDataType>();

    return (
        <Table data={SampleUsers} disableRowSelection={false}>
            <Table.Header headers={columnHeaders} />
            <Table.Body>{(user) => <TableListItem user={user} />}</Table.Body>
        </Table>
    );
};

export default TableComponentExample;
