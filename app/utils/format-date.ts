import dayjs from "dayjs";

/**
 * Formats a given date string or the current date to "MMMM DD, YYYY" format.
 *
 * @param  [date] - The date string to be formatted. If not provided, the current date will be used.
 * @returns {string} The formatted date string.
 */
export const formatDate = (
    date: string,
    format: string = "MMM DD, YYYY"
): string => {
    if (!date) throw new Error("Date is required");
    return dayjs(date).format(format);
};

export const formatMonthYear = (date: string | Date): string => {
    return dayjs(date).format("MMMM - YYYY").toUpperCase();
};
