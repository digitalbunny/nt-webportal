import FormInputs from "~/routes/examples/example-form/form-inputs";
import SearchBox from "~/components/search-box";

const ExampleInputs = () => {
    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
                <SearchBox />
            </div>

            <FormInputs />
        </div>
    );
};

export default ExampleInputs;
