import { useState } from "react";

import { cn } from "~/utils";
import type { FC } from "react";

import {
    ComposableMap,
    Geographies,
    Geography,
    ZoomableGroup,
} from "react-simple-maps";

interface LocationData {
    country: string;
    percentage: number;
}

export interface VisitorLocationsMapEnhancedProps {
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
    Germany: "DE",
    Ghana: "GH",
    Italy: "IT",
    Kenya: "KE",
    Morocco: "MA",
    Nigeria: "NG",
    Norway: "NO",
    "South Africa": "ZA",
    Spain: "ES",
    Tanzania: "TZ",
    Uganda: "UG",
    "United Kingdom": "UK",
    "United Republic of Tanzania": "TZ",
    "United States": "US",
};

const VisitorLocationsMapEnhanced: FC<VisitorLocationsMapEnhancedProps> = ({
    data,
    highlightColor = "#4ade80",
    baseColor = "#e5e7eb",
    wrapperClassName,
    height = "h-96",
}) => {
    const [tooltipContent, setTooltipContent] = useState("");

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
                    <ZoomableGroup zoom={1.2} center={[20, 0]}>
                        <Geographies geography={geoUrl}>
                            {({ geographies }) =>
                                geographies.map((geo) => {
                                    const countryISO = geo.properties.ISO_A2;
                                    const visitorData =
                                        isoToDataMap[countryISO];
                                    const fillColor = visitorData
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
                                                    cursor: visitorData
                                                        ? "pointer"
                                                        : "default",
                                                    fill: visitorData
                                                        ? highlightColor
                                                        : "#d1d5db",
                                                    outline: "none",
                                                },
                                                pressed: {
                                                    fill: visitorData
                                                        ? highlightColor
                                                        : baseColor,
                                                    outline: "none",
                                                },
                                            }}
                                            onMouseEnter={() => {
                                                if (visitorData) {
                                                    setTooltipContent(
                                                        `${visitorData.country}: ${visitorData.percentage}%`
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

                {/* Tooltip */}
                {tooltipContent && (
                    <div className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2 transform rounded-lg bg-gray-900 px-3 py-2 text-sm text-white shadow-lg">
                        {tooltipContent}
                    </div>
                )}
            </div>
        </div>
    );
};

export default VisitorLocationsMapEnhanced;
