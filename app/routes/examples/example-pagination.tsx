import Pagination from "~/components/pagination";
import Table from "~/routes/examples/example-table/table";

const ExamplePagination = () => {
    return (
        <div className="space-y-4">
            <Table />

            <Pagination totalPages={0} currentPage={0} />
        </div>
    );
};

export default ExamplePagination;
