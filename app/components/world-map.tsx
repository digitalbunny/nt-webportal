import { useState } from "react";

import { cn } from "~/utils";
import type { FC } from "react";

import {
    ComposableMap,
    Geographies,
    Geography,
    ZoomableGroup,
} from "react-simple-maps";
import { MinusIcon } from "@heroicons/react/24/outline";
import { PlusIcon } from "~/components/icons";

interface LocationData {
    country: string;
    percentage: number;
}

export interface VisitorLocationsMapProps {
    data: LocationData[];
    highlightColor?: string;
    baseColor?: string;
    wrapperClassName?: string;
    height?: string;
}

const geoUrl = "https://unpkg.com/world-atlas@2/countries-110m.json";

const countryToISO: Record<string, string> = {
    Australia: "AU",
    Botswana: "BW",
    Canada: "CA",
    "Democratic Republic of Congo": "CD",
    Egypt: "EG",
    Ethiopia: "ET",
    France: "FR",
    Gabon: "GA",
    Germany: "DE",
    Ghana: "GH",
    Italy: "IT",
    Kenya: "KE",
    Morocco: "MA",
    Nigeria: "NG",
    Norway: "NO",
    Somalia: "SO",
    "South Africa": "ZA",
    Spain: "ES",
    Tanzania: "TZ",
    Tunisia: "TN",
    Uganda: "UG",
    "United Kingdom": "GB",
    "United Republic of Tanzania": "TZ",
    "United States": "US",
};

type Position = {
    coordinates: [number, number];
    zoom: number;
};

const VisitorLocationsMap: FC<VisitorLocationsMapProps> = ({
    data,
    highlightColor = "#4ade80",
    baseColor = "#e5e7eb",
    wrapperClassName,
    height = "h-96",
}) => {
    const [tooltipContent, setTooltipContent] = useState("");
    const [position, setPosition] = useState<Position>({
        coordinates: [20, 0],
        zoom: 1.2,
    });

    const isoToDataMap = data.reduce(
        (acc, item) => {
            const isoCode = countryToISO[item.country];
            if (isoCode) {
                acc[isoCode] = item;
            }
            return acc;
        },
        {} as Record<string, LocationData>
    );

    function handleZoomIn() {
        if (position.zoom >= 5) return;
        setPosition((pos) => ({ ...pos, zoom: pos.zoom * 1.5 }));
    }

    function handleZoomOut() {
        if (position.zoom <= 1) return;
        setPosition((pos) => ({ ...pos, zoom: pos.zoom / 1.5 }));
    }

    function handleMoveEnd(position: Position) {
        setPosition(position);
    }

    return (
        <div
            className={cn(
                "w-full overflow-hidden rounded-md bg-white shadow-sm",
                height,
                wrapperClassName
            )}
        >
            <div className="relative h-full w-full">
                <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{
                        center: [20, 0],
                        scale: 140,
                    }}
                    width={800}
                    height={400}
                    style={{
                        height: "100%",
                        width: "100%",
                    }}
                >
                    <ZoomableGroup
                        center={position.coordinates as [number, number]}
                        zoom={position.zoom}
                        onMoveEnd={handleMoveEnd}
                    >
                        <Geographies geography={geoUrl}>
                            {({ geographies }) =>
                                geographies.map((geo) => {
                                    if (geo.rsmKey === geographies[0].rsmKey) {
                                        console.log(
                                            "Geography properties:",
                                            geo.properties
                                        );
                                    }

                                    const countryISO =
                                        geo.properties.ISO_A2 ||
                                        geo.properties.ISO_A2_EH ||
                                        geo.properties.ISO2 ||
                                        geo.id;

                                    const visitorData =
                                        isoToDataMap[countryISO];

                                    const countryName =
                                        geo.properties.NAME ||
                                        geo.properties.name;
                                    const visitorDataByName = data.find(
                                        (item) => item.country === countryName
                                    );

                                    const hasVisitors =
                                        visitorData || visitorDataByName;
                                    const fillColor = hasVisitors
                                        ? highlightColor
                                        : baseColor;

                                    return (
                                        <Geography
                                            key={geo.rsmKey}
                                            geography={geo}
                                            fill={fillColor}
                                            stroke="#fff"
                                            strokeWidth={0.5}
                                            style={{
                                                default: {
                                                    outline: "none",
                                                },
                                                hover: {
                                                    cursor: hasVisitors
                                                        ? "pointer"
                                                        : "default",
                                                    fill: hasVisitors
                                                        ? highlightColor
                                                        : "#d1d5db",
                                                    outline: "none",
                                                },
                                                pressed: {
                                                    fill: hasVisitors
                                                        ? highlightColor
                                                        : baseColor,
                                                    outline: "none",
                                                },
                                            }}
                                            onMouseEnter={() => {
                                                const displayData =
                                                    visitorData ||
                                                    visitorDataByName;
                                                if (displayData) {
                                                    setTooltipContent(
                                                        `${displayData.country}: ${displayData.percentage}%`
                                                    );
                                                }
                                            }}
                                            onMouseLeave={() => {
                                                setTooltipContent("");
                                            }}
                                        />
                                    );
                                })
                            }
                        </Geographies>
                    </ZoomableGroup>
                </ComposableMap>

                {tooltipContent && (
                    <div className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2 transform rounded-lg bg-gray-900 px-3 py-2 text-sm text-white shadow-lg">
                        {tooltipContent}
                    </div>
                )}

                <div
                    className={
                        "center border-primary-50 divide-primary-50 absolute right-4 bottom-4 divide-x overflow-hidden rounded-lg border bg-white"
                    }
                >
                    <button
                        onClick={handleZoomIn}
                        className={"hover:bg-primary-100 cursor-pointer p-1"}
                    >
                        <PlusIcon className={"size-5"} />
                    </button>
                    <button
                        onClick={handleZoomOut}
                        className={"hover:bg-primary-100 cursor-pointer p-1"}
                    >
                        <MinusIcon className={"size-5"} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VisitorLocationsMap;
