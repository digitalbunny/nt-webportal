import Pagination from "~/components/pagination";
import Table from "~/routes/examples/example-table/table";

const ExamplePagination = () => {
    return (
        <div className="space-y-4">
            <Table />

            <Pagination totalCount={80} pageSize={10} />
        </div>
    );
};

export default ExamplePagination;
