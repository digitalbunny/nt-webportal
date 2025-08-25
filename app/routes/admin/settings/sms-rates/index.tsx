import { type ColumnHeader, createTable } from "~/components/table-v2";
import {
    type TypeSmsRate,
    useGetSmsRates,
} from "~/routes/admin/settings/sms-rates/resources";
import Card from "~/components/card";
import { FolderSearchIcon } from "~/components/icons";
import InsureData from "~/components/insure-data";
import LinkButton from "~/components/buttons/link-button";
import { Outlet } from "react-router";
import PageHeader from "~/components/page-header";
import RateColumnItem from "~/routes/admin/settings/sms-rates/rate-list-item";
import SearchBox from "~/components/search-box";
import SmsRateLoader from "~/routes/admin/settings/sms-rates/loading-elements";
import { useEmptyState } from "~/hooks/useEmptyState";
import { useGetPricingSchemes } from "~/routes/admin/settings/schemes/resources";
import { useSearchParamsState } from "r3-utils/hooks";

const columnHeaders: ColumnHeader[] = [
    { id: "id", label: "id" },
    { id: "volume", label: "Volume Range" },
    { id: "price", label: "Rate per sms" },
    { id: "updated_at", label: "Updated" },
    { id: "actions", label: "" },
];

const SmsRatesTable = createTable<TypeSmsRate>();

function SmsRates() {
    const [searchParams, setSearchParams] = useSearchParamsState();

    const { rates, isLoading } = useGetSmsRates({
        ...searchParams,
    });

    const { schemes } = useGetPricingSchemes();

    const totalRecords = rates?.data.length ?? 0;

    const schemeOptions = schemes?.data.map((option) => ({
        label: option.name,
        value: option.id,
    }));

    const EmptyState = useEmptyState({
        illustration: FolderSearchIcon,
        noDataText: `There are no sms rate available for this scheme.
        This section will populate once you create new rate.`,
        noDataTitle: "No Rates available Available!",
        shouldShow: totalRecords == 0 && !isLoading,
    });

    return (
        <div className="space-y-8">
            <Outlet />
            <PageHeader
                title={"SMS Rate Configuration"}
                description={"Configure pricing based on volume tiers"}
            >
                <LinkButton
                    href="/admin/settings/sms-rates/new"
                    intent={"primary"}
                >
                    Create Rates
                </LinkButton>
            </PageHeader>

            <Card className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 px-5">
                    <select
                        className="focus:border-primary-900 rounded-2xl text-xs focus:ring-0 focus:outline-none"
                        onChange={(event) =>
                            setSearchParams({ schemeId: event?.target.value })
                        }
                    >
                        {schemeOptions?.map((el) => (
                            <option value={el.value} key={el.value}>
                                {el.label}
                            </option>
                        ))}
                    </select>

                    <SearchBox />
                </div>

                <SmsRatesTable
                    data={rates?.data ?? []}
                    disableRowSelection={true}
                >
                    <SmsRatesTable.Header headers={columnHeaders} />
                    <InsureData
                        data={rates?.data}
                        loading={isLoading}
                        loadingElement={<SmsRateLoader />}
                    >
                        <SmsRatesTable.Body>
                            {(rate) => <RateColumnItem rate={rate} />}
                        </SmsRatesTable.Body>
                    </InsureData>
                </SmsRatesTable>
                <EmptyState />
            </Card>
        </div>
    );
}

export default SmsRates;
