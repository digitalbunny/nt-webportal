/**
 * Converts a hex color string to an RGB array [r, g, b].
 * @param hex The hex color string (e.g., "#RRGGBB", "RRGGBB", "#RGB", "RGB").
 * @returns An array [r, g, b] or null if the color is invalid.
 */
const hexToRgb = (hex: string): number[] | null => {
    // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, function (m, r, g, b) {
        return r + r + g + g + b + b;
    });

    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? [
              parseInt(result[1], 16),
              parseInt(result[2], 16),
              parseInt(result[3], 16),
          ]
        : null;
};

/**
 * Parses an RGBA or RGB string to an RGB array.
 * @param rgba The RGBA/RGB color string (e.g., "rgb(R,G,B)", "rgba(R,G,B,A)").
 * @returns An array [r, g, b] or null if parsing fails.
 */
const rgbaToRgb = (rgba: string): number[] | null => {
    const parts = rgba.match(/\d+/g);
    if (parts && parts.length >= 3) {
        return [parseInt(parts[0]), parseInt(parts[1]), parseInt(parts[2])];
    }
    return null;
};

/**
 * Determines whether text should be white or black based on background color luminance.
 * It currently supports hex, rgb, and rgba color formats. For other formats (e.g., named colors),
 * it defaults to 'black' text and logs a warning.
 *
 * @param backgroundColor The background color string (e.g., "#RRGGBB", "rgb(R,G,B)", "rgba(R,G,B,A)").
 * @returns "black" or "white".
 */
export const getContrastingTextColor = (
    backgroundColor: string
): "black" | "white" => {
    let r, g, b;

    // Try parsing as hex
    let rgb = hexToRgb(backgroundColor);
    if (rgb) {
        [r, g, b] = rgb;
    } else {
        // Try parsing as rgba/rgb
        rgb = rgbaToRgb(backgroundColor);
        if (rgb) {
            [r, g, b] = rgb;
        } else {
            // Fallback for named colors or other invalid formats.
            // In a real application, consider a more robust color parsing library
            // (e.g., 'color', 'chroma-js', 'tinycolor2') for comprehensive support.
            console.warn(
                `Could not parse color: ${backgroundColor}. Defaulting to black text for safety.`
            );
            return "black"; // Default to black text if color parsing fails
        }
    }

    // Calculate luminance using the WCAG 2.0 formula
    // (https://www.w3.org/TR/WCAG20/#relativeluminancedef)
    const getLuminanceChannel = (c: number) => {
        c /= 255; // convert to sRGB
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };

    const lumR = getLuminanceChannel(r);
    const lumG = getLuminanceChannel(g);
    const lumB = getLuminanceChannel(b);

    const luminance = 0.2126 * lumR + 0.7152 * lumG + 0.0722 * lumB;

    // A common threshold for light vs. dark is around 0.179.
    // Adjust this value as needed to fit your design's perceived contrast.
    return luminance > 0.179 ? "black" : "white";
};

export const hexToRgba = (hex: string, alpha: number): string => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, function (m, r, g, b) {
        return r + r + g + g + b + b;
    });

    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
        const r = parseInt(result[1], 16);
        const g = parseInt(result[2], 16);
        const b = parseInt(result[3], 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    // Fallback if hex is invalid. You might want a more robust error handling.
    return `rgba(0, 0, 0, ${alpha})`; // Default to black with alpha
};
