import type { FC, SVGProps } from "react";
import type { IconType } from "~/types";

export function StackedCoinsIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <ellipse cx="15.5" cy="11" rx="6.5" ry="2"></ellipse>
                <path d="M22 15.5c0 1.105-2.91 2-6.5 2s-6.5-.895-6.5-2"></path>
                <path d="M22 11v8.8c0 1.215-2.91 2.2-6.5 2.2S9 21.015 9 19.8V11"></path>
                <ellipse cx="8.5" cy="4" rx="6.5" ry="2"></ellipse>
                <path d="M6 11c-1.892-.23-3.63-.825-4-2m4 7c-1.892-.23-3.63-.825-4-2"></path>
                <path d="M6 21c-1.892-.23-3.63-.826-4-2V4m13 2V4"></path>
            </g>
        </svg>
    );
}

export function NotificationIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M2.53 14.77c-.213 1.394.738 2.361 1.902 2.843c4.463 1.85 10.673 1.85 15.136 0c1.164-.482 2.115-1.45 1.902-2.843c-.13-.857-.777-1.57-1.256-2.267c-.627-.924-.689-1.931-.69-3.003C19.525 5.358 16.157 2 12 2S4.475 5.358 4.475 9.5c0 1.072-.062 2.08-.69 3.003c-.478.697-1.124 1.41-1.255 2.267"></path>
                <path d="M8 19c.458 1.725 2.076 3 4 3c1.925 0 3.541-1.275 4-3"></path>
            </g>
        </svg>
    );
}

export function MegaphoneIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M14.926 4.411L8.274 7.605a2.43 2.43 0 0 1-1.617.182a8 8 0 0 0-.695-.14C4.137 7.44 3 8.884 3 10.545v.912c0 1.66 1.137 3.105 2.962 2.896a7 7 0 0 0 .695-.139a2.43 2.43 0 0 1 1.617.183l6.652 3.193c1.527.733 2.291 1.1 3.142.814c.852-.286 1.144-.899 1.728-2.125a12.17 12.17 0 0 0 0-10.556c-.584-1.226-.876-1.84-1.728-2.125c-.851-.286-1.615.08-3.142.814"></path>
                <path d="M13 17v.5c0 1.284 0 1.926-.224 2.289a1.5 1.5 0 0 1-1.41.705c-.425-.038-.939-.424-1.966-1.194l-1.2-.9C7.223 17.667 7 17.222 7 16v-1.5m.5-.5V8"></path>
            </g>
        </svg>
    );
}

export function MessageIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M14.17 20.89c4.184-.277 7.516-3.657 7.79-7.9c.053-.83.053-1.69 0-2.52c-.274-4.242-3.606-7.62-7.79-7.899a33 33 0 0 0-4.34 0c-4.184.278-7.516 3.657-7.79 7.9a20 20 0 0 0 0 2.52c.1 1.545.783 2.976 1.588 4.184c.467.845.159 1.9-.328 2.823c-.35.665-.526.997-.385 1.237c.14.24.455.248 1.084.263c1.245.03 2.084-.322 2.75-.813c.377-.279.566-.418.696-.434s.387.09.899.3c.46.19.995.307 1.485.34c1.425.094 2.914.094 4.342 0M11.995 12h.01m3.986 0H16m-8 0h.009"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function MessageDoneIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M11.5 3.004q-.845.012-1.67.067c-4.184.278-7.516 3.658-7.79 7.9a20 20 0 0 0 0 2.52c.1 1.545.783 2.976 1.588 4.184c.467.845.159 1.901-.328 2.823c-.35.665-.526.997-.385 1.237c.14.24.455.248 1.084.263c1.245.03 2.084-.322 2.75-.813c.377-.279.566-.418.696-.434s.387.09.899.3c.46.19.995.307 1.485.34c1.425.094 2.914.095 4.342 0c4.183-.278 7.515-3.658 7.789-7.9c.053-.83.053-1.69 0-2.52a8.6 8.6 0 0 0-.532-2.47"></path>
                <path d="M14 6s1 0 2 2c0 0 3.177-5 6-6M11.995 12.5h.01m3.986 0H16m-8 0h.009"></path>
            </g>
        </svg>
    );
}

export function PencilEditIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m15.214 5.982l1.402-1.401a1.982 1.982 0 0 1 2.803 2.803l-1.401 1.402m-2.804-2.804L6.98 14.216c-1.045 1.046-1.568 1.568-1.924 2.205S4.342 18.561 4 20c1.438-.342 2.942-.7 3.579-1.056s1.16-.879 2.205-1.924l8.234-8.234m-2.804-2.804l2.804 2.804M11 20h6"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function ContactIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M12 22c-4.007 0-6.01 0-7.255-1.318S3.5 17.242 3.5 13s0-6.364 1.245-7.682S7.993 4 12 4s6.01 0 7.255 1.318S20.5 8.758 20.5 13s0 6.364-1.245 7.682S16.007 22 12 22M8 4V2m8 2V2"></path>
                <path d="M14.018 9.493a2 2 0 1 1-4 0a2 2 0 0 1 4 0m-5.955 7.223c1.058-1.63 2.739-2.24 3.955-2.239s2.848.61 3.906 2.24c.068.105.087.234.025.344c-.247.439-1.016 1.31-1.57 1.369c-.638.067-2.307.077-2.36.077s-1.772-.01-2.41-.077c-.556-.06-1.324-.93-1.572-1.37c-.061-.109-.042-.238.026-.344"></path>
            </g>
        </svg>
    );
}

export function SettingsIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="m21.318 7.141l-.494-.856c-.373-.648-.56-.972-.878-1.101c-.317-.13-.676-.027-1.395.176l-1.22.344c-.459.106-.94.046-1.358-.17l-.337-.194a2 2 0 0 1-.788-.967l-.334-.998c-.22-.66-.33-.99-.591-1.178c-.261-.19-.609-.19-1.303-.19h-1.115c-.694 0-1.041 0-1.303.19c-.261.188-.37.518-.59 1.178l-.334.998a2 2 0 0 1-.789.967l-.337.195c-.418.215-.9.275-1.358.17l-1.22-.345c-.719-.203-1.078-.305-1.395-.176c-.318.129-.505.453-.878 1.1l-.493.857c-.35.608-.525.911-.491 1.234c.034.324.268.584.736 1.105l1.031 1.153c.252.319.431.875.431 1.375s-.179 1.056-.43 1.375l-1.032 1.152c-.468.521-.702.782-.736 1.105s.14.627.49 1.234l.494.857c.373.647.56.971.878 1.1s.676.028 1.395-.176l1.22-.344a2 2 0 0 1 1.359.17l.336.194c.36.23.636.57.788.968l.334.997c.22.66.33.99.591 1.18c.262.188.609.188 1.303.188h1.115c.694 0 1.042 0 1.303-.189s.371-.519.59-1.179l.335-.997c.152-.399.428-.738.788-.968l.336-.194c.42-.215.9-.276 1.36-.17l1.22.344c.718.204 1.077.306 1.394.177c.318-.13.505-.454.878-1.101l.493-.857c.35-.607.525-.91.491-1.234s-.268-.584-.736-1.105l-1.031-1.152c-.252-.32-.431-.875-.431-1.375s.179-1.056.43-1.375l1.032-1.153c.468-.52.702-.781.736-1.105s-.14-.626-.49-1.234"></path>
                <path d="M15.52 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0"></path>
            </g>
        </svg>
    );
}

export function SourceCodeIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m17 8l1.84 1.85c.773.778 1.16 1.167 1.16 1.65s-.387.872-1.16 1.65L17 15M7 8L5.16 9.85C4.387 10.628 4 11.017 4 11.5s.387.872 1.16 1.65L7 15m7.5-11l-5 16"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function CodeFolderIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M9 7h7.75c2.107 0 3.16 0 3.917.506a3 3 0 0 1 .827.827C22 9.09 22 10.143 22 12.25c0 3.511 0 5.267-.843 6.528a5 5 0 0 1-1.38 1.38C18.518 21 16.762 21 13.25 21H12c-4.714 0-7.071 0-8.536-1.465C2 18.072 2 15.715 2 11V7.944c0-1.816 0-2.724.38-3.406A3 3 0 0 1 3.538 3.38C4.22 3 5.128 3 6.944 3C8.108 3 8.69 3 9.2 3.191c1.163.436 1.643 1.493 2.168 2.542L12 7"></path>
                <path d="m15.5 12l.92.793c.387.333.58.5.58.707s-.193.374-.58.707L15.5 15m-7-3l-.92.793c-.387.333-.58.5-.58.707s.193.374.58.707L8.5 15m4.5-4l-2 5"></path>
            </g>
        </svg>
    );
}

export function ChartBarIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M4 15v4m8-10v10m10 3H2m18-9v6M5.6 8.8a2 2 0 1 0-3.2 2.4a2 2 0 0 0 3.2-2.4m0 0l4.8-3.6m0 0a2 2 0 0 0 3.39-.305M10.4 5.2a2 2 0 1 1 3.39-.305m0 0l4.42 2.21m0 0a2 2 0 1 0 3.578 1.79a2 2 0 0 0-3.577-1.79"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function HomeIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="m9 22l-.251-3.509a3.259 3.259 0 1 1 6.501 0L15 22"></path>
                <path d="M2.352 13.214c-.354-2.298-.53-3.446-.096-4.465s1.398-1.715 3.325-3.108L7.021 4.6C9.418 2.867 10.617 2 12.001 2c1.382 0 2.58.867 4.978 2.6l1.44 1.041c1.927 1.393 2.89 2.09 3.325 3.108c.434 1.019.258 2.167-.095 4.464l-.301 1.96c-.5 3.256-.751 4.884-1.919 5.856S16.554 22 13.14 22h-2.28c-3.415 0-5.122 0-6.29-.971c-1.168-.972-1.418-2.6-1.918-5.857z"></path>
            </g>
        </svg>
    );
}

export function InvoiceIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M4 18.646V8.054c0-2.854 0-4.28.879-5.167C5.757 2 7.172 2 10 2h4c2.828 0 4.243 0 5.121.887C20 3.773 20 5.2 20 8.054v10.592c0 1.511 0 2.267-.462 2.565c-.755.486-1.922-.534-2.509-.904c-.485-.306-.727-.458-.997-.467c-.29-.01-.537.137-1.061.467l-1.911 1.205c-.516.325-.773.488-1.06.488s-.544-.163-1.06-.488l-1.91-1.205c-.486-.306-.728-.458-.997-.467c-.291-.01-.538.137-1.062.467c-.587.37-1.754 1.39-2.51.904C4 20.913 4 20.158 4 18.646M11 11H8m6-4H8"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function RingSpinnerIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="currentColor"
                d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
                opacity=".25"
            ></path>
            <path
                fill="currentColor"
                d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"
            >
                <animateTransform
                    attributeName="transform"
                    dur="0.75s"
                    repeatCount="indefinite"
                    type="rotate"
                    values="0 12 12;360 12 12"
                ></animateTransform>
            </path>
        </svg>
    );
}

export function ChevronRightIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m10 17l5-5l-5-5"
            ></path>
        </svg>
    );
}

export function ChevronLeftIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m14 7l-5 5l5 5"
            ></path>
        </svg>
    );
}

export function ArrowRightUpIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="currentColor"
                d="M5.47 17.47a.75.75 0 1 0 1.06 1.06l6.97-6.97l3.97 3.97a.75.75 0 0 0 1.28-.53V6a.75.75 0 0 0-.75-.75H9a.75.75 0 0 0-.53 1.28l3.97 3.97z"
            ></path>
        </svg>
    );
}

export function ArrowLeftIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M20 12H4m0 0l6-6m-6 6l6 6"
            ></path>
        </svg>
    );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M4 12h16m0 0l-6-6m6 6l-6 6"
            ></path>
        </svg>
    );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6v12m-6-6h12"
            ></path>
        </svg>
    );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m21 21l-4.343-4.343m0 0A8 8 0 1 0 5.343 5.343a8 8 0 0 0 11.314 11.314"
            ></path>
        </svg>
    );
}

export function RocketIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m11.801 6.49l1.486-1.486c1.673-1.673 3.862-2.367 6.18-2.48c.902-.044 1.352-.066 1.714.295c.361.362.34.812.295 1.714c-.113 2.318-.807 4.507-2.48 6.18L17.511 12.2c-1.224 1.223-1.572 1.571-1.315 2.898c.254 1.014.499 1.995-.238 2.732c-.894.895-1.71.895-2.604 0l-7.183-7.183c-.895-.894-.895-1.71 0-2.604c.737-.737 1.718-.492 2.732-.238c1.327.257 1.675-.091 2.898-1.315m5.195.51h.009M2.5 21.5l5-5m1 5l2-2m-8-4l2-2"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function InfoCircleIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10s10-4.477 10-10"></path>
                <path d="M12.242 17v-5c0-.471 0-.707-.146-.854c-.147-.146-.382-.146-.854-.146m.75-3h.009"></path>
            </g>
        </svg>
    );
}

export function QuestionCircleIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M10 9a2 2 0 1 1 3.683 1.08C13.085 11.01 12 11.896 12 13v.5m-.008 3.5h.009"></path>
            </g>
        </svg>
    );
}

export function UserIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M6.578 15.482c-1.415.842-5.125 2.562-2.865 4.715C4.816 21.248 6.045 22 7.59 22h8.818c1.546 0 2.775-.752 3.878-1.803c2.26-2.153-1.45-3.873-2.865-4.715a10.66 10.66 0 0 0-10.844 0M16.5 6.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function LogoutIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m11 3l-.663.234c-2.578.91-3.868 1.365-4.602 2.403S5 8.043 5 10.777v2.445c0 2.735 0 4.102.735 5.14c.734 1.039 2.024 1.494 4.602 2.404L11 21m10-9H11m10 0c0-.7-1.994-2.008-2.5-2.5M21 12c0 .7-1.994 2.008-2.5 2.5"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function DotsVerticalIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0m0 7a1 1 0 1 0 2 0a1 1 0 1 0-2 0m0-14a1 1 0 1 0 2 0a1 1 0 1 0-2 0"
            ></path>
        </svg>
    );
}

export function TrashIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M4 7h16m-10 4v6m4-6v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
            ></path>
        </svg>
    );
}

export function HeadsetIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            >
                <path d="M4 13.5V13c0-4.97 3.582-9 8-9s8 4.03 8 9v.5"></path>
                <path
                    fill="currentColor"
                    d="M2 17.438v-1.877a2 2 0 0 1 1.515-1.94L4 13.5l1.254-.314a.6.6 0 0 1 .746.582v5.463a.6.6 0 0 1-.746.582l-1.74-.434A2 2 0 0 1 2 17.438m20 0v-1.877a2 2 0 0 0-1.515-1.94L20 13.5l-1.255-.314a.6.6 0 0 0-.745.582v5.463a.6.6 0 0 0 .745.582l1.74-.434A2 2 0 0 0 22 17.438"
                ></path>
            </g>
        </svg>
    );
}

export function WalletIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M16 14a1.5 1.5 0 1 0 3 0a1.5 1.5 0 0 0-3 0m2.9-6q.1-.486.1-1a5 5 0 1 0-9.9 1"></path>
                <path d="M7 7.993h9c2.828 0 4.243 0 5.121.88c.879.878.879 2.293.879 5.123v2.001c0 2.83 0 4.245-.879 5.124C20.243 22 18.828 22 16 22h-6c-3.771 0-5.657 0-6.828-1.172S2 17.769 2 13.996v-2c0-3.774 0-5.66 1.172-6.833C4.115 4.22 5.52 4.036 8 4h2"></path>
            </g>
        </svg>
    );
}

export function UserGroupIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M20.774 18c.75 0 1.345-.471 1.88-1.13c1.096-1.35-.703-2.43-1.389-2.957c-.697-.537-1.476-.842-2.265-.913m-1-2a2.5 2.5 0 0 0 0-5M3.226 18c-.75 0-1.345-.471-1.88-1.13c-1.096-1.35.703-2.43 1.389-2.957C3.432 13.376 4.21 13.07 5 13m.5-2a2.5 2.5 0 0 1 0-5m2.584 9.111c-1.022.632-3.701 1.922-2.07 3.536C6.813 19.436 7.7 20 8.817 20h6.368c1.117 0 2.004-.564 2.801-1.353c1.632-1.614-1.047-2.904-2.069-3.536a7.46 7.46 0 0 0-7.832 0M15.5 7.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function KeyIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M13.5 13.5c1.624.696 2.437 1.044 3.256.935q.139-.018.274-.05c.806-.185 1.444-.796 2.721-2.017l.15-.144c.969-.968 1.453-1.452 1.57-2.44c.118-.989-.134-1.402-.64-2.228a13.2 13.2 0 0 0-1.945-2.442a13.2 13.2 0 0 0-2.442-1.946c-.826-.505-1.24-.757-2.228-.64c-.988.118-1.472.602-2.44 1.57l-.144.15C10.411 5.526 9.8 6.164 9.615 6.97q-.032.137-.05.275c-.11.82.239 1.631.935 3.256"></path>
                <path d="m10.5 10.499l-8 8v3h3v-2h2v-2h2l4-4M17 7l-1 1"></path>
            </g>
        </svg>
    );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M19 5L5 19M5 5l14 14"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function NetworkOfflineIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 12v8m-.5-12.937q.24-.062.5-.063a2 2 0 0 1 1.937 2.5M2 2l20 20M16.959 6C17.619 6.87 18 7.898 18 9s-.381 2.13-1.041 3M7.04 12C6.381 11.13 6 10.102 6 9c0-.704.156-1.378.44-2m13.876-3C21.38 5.43 22 7.15 22 9s-.62 3.57-1.684 5M3.684 4C2.62 5.43 2 7.15 2 9s.62 3.57 1.684 5"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function ServerOffIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5m-5 0L2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2zm12 7v-1a2 2 0 0 0-2-2h-1M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5l.5.5l-8-8zm2 4h.01M2 2l20 20"
            ></path>
        </svg>
    );
}

export function FileUnknownIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M3.5 3.978A1.99 1.99 0 0 1 5.5 2c1.105 0 2 .886 2 1.978c0 .394-.116.76-.317 1.069C6.585 5.966 5.5 6.842 5.5 7.934v.495M5.5 11h.012M10.5 2h2.273c3.26 0 4.892 0 6.024.798c.324.228.612.5.855.805c.848 1.066.848 2.6.848 5.67v2.545c0 2.963 0 4.445-.469 5.628c-.754 1.903-2.348 3.403-4.37 4.113c-1.257.441-2.83.441-5.98.441c-1.798 0-2.698 0-3.416-.252c-1.155-.406-2.066-1.263-2.497-2.35c-.268-.676-.268-1.523-.268-3.216V14"></path>
                <path d="M20.5 12a3.333 3.333 0 0 1-3.333 3.333c-.666 0-1.451-.116-2.098.057a1.67 1.67 0 0 0-1.179 1.179c-.173.647-.057 1.432-.057 2.098A3.333 3.333 0 0 1 10.5 22"></path>
            </g>
        </svg>
    );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m6 13.626l1.606 1.722c.886.95 1.329 1.424 1.825 1.574c.436.131.9.096 1.315-.1c.473-.224.852-.761 1.612-1.836L18 7"
            ></path>
        </svg>
    );
}

export function ExclamationTriangleIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 8.5V14m0 3.247v-.5m-6.02-5.985C8.608 5.587 9.92 3 12 3s3.393 2.587 6.02 7.762l.327.644c2.182 4.3 3.274 6.45 2.287 8.022C19.648 21 17.208 21 12.327 21h-.654c-4.88 0-7.321 0-8.307-1.572s.105-3.722 2.287-8.022z"
            ></path>
        </svg>
    );
}

export function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M17 3.338A9.95 9.95 0 0 0 12 2C6.477 2 2 6.477 2 12s4.477 10 10 10s10-4.477 10-10q-.002-1.03-.2-2"></path>
                <path d="M8 12.5s1.5 0 3.5 3.5c0 0 5.559-9.167 10.5-11"></path>
            </g>
        </svg>
    );
}

export function FolderSearchIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M7 6.5h9.75c2.107 0 3.16 0 3.917.506a3 3 0 0 1 .827.827C22 8.59 22 9.393 22 11.5m-10-5l-.633-1.267c-.525-1.05-1.005-2.106-2.168-2.542C8.69 2.5 8.108 2.5 6.944 2.5c-1.816 0-2.724 0-3.406.38A3 3 0 0 0 2.38 4.038C2 4.72 2 5.628 2 7.444V10.5c0 4.714 0 7.071 1.464 8.535C4.822 20.394 6.944 20.493 11 20.5h1m10 1l-2.147-2.147m0 0a3.43 3.43 0 0 0 1.004-2.424a3.429 3.429 0 1 0-1.004 2.424"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function DownloadIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m3 14l.234.663c.91 2.578 1.365 3.868 2.403 4.602s2.406.735 5.14.735h2.445c2.735 0 4.102 0 5.14-.735c1.039-.734 1.494-2.024 2.404-4.602L21 14m-9 0V4m0 10c-.7 0-2.008-1.994-2.5-2.5M12 14c.7 0 2.008-1.994 2.5-2.5"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function UploadIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m3 14l.234.663c.91 2.578 1.365 3.868 2.403 4.602s2.406.735 5.14.735h2.445c2.735 0 4.102 0 5.14-.735c1.039-.734 1.494-2.024 2.404-4.602L21 14M12 4v10m0-10c-.7 0-2.008 1.994-2.5 2.5M12 4c.7 0 2.008 1.994 2.5 2.5"
                color="currentColor"
            ></path>
        </svg>
    );
}

export function StickyNoteIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="m16.596 20.699l-2.445.647c-2.263.6-3.395.899-4.281.408c-.887-.49-1.182-1.58-1.773-3.758l-1.462-5.391c-.59-2.179-.886-3.268-.367-4.13c.52-.863 1.651-1.163 3.914-1.762l4-1.06c2.264-.598 3.395-.898 4.282-.407c.886.49 1.182 1.58 1.772 3.758l1.468 5.413c.251.926.377 1.39.239 1.825m-5.347 4.457c.752-.2.758-.202 1.343-.704l2.743-2.355c.749-.642 1.123-.963 1.261-1.398m-5.347 4.457s.588-4.593 1.904-5.199c1.493-.687 3.443.742 3.443.742"></path>
                <path d="M17 5.001c-.064-1.073-.243-1.749-.752-2.233c-.78-.742-2.03-.746-4.532-.754l-4.423-.013c-2.502-.007-3.753-.01-4.528.727s-.771 1.928-.764 4.31l.018 5.893c.008 2.381.011 3.572.79 4.314c.78.742 2.031.746 4.533.753l.681.002"></path>
            </g>
        </svg>
    );
}

export function FileUploadIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M12.5 2h.273c3.26 0 4.892 0 6.024.798c.324.228.612.5.855.805c.848 1.066.848 2.6.848 5.67v2.545c0 2.963 0 4.445-.469 5.628c-.754 1.903-2.348 3.403-4.37 4.113c-1.257.441-2.83.441-5.98.441c-1.798 0-2.698 0-3.416-.252c-1.155-.406-2.066-1.263-2.497-2.35c-.268-.676-.268-1.523-.268-3.216V12"></path>
                <path d="M20.5 12a3.333 3.333 0 0 1-3.333 3.333c-.666 0-1.451-.116-2.098.057a1.67 1.67 0 0 0-1.179 1.179c-.173.647-.057 1.432-.057 2.098A3.333 3.333 0 0 1 10.5 22m-6-17.5C4.992 3.994 6.3 2 7 2m2.5 2.5C9.008 3.994 7.7 2 7 2m0 0v8"></path>
            </g>
        </svg>
    );
}

export function SearchingIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M4 10c-.49-.037-.83-.12-1.111-.309a2 2 0 0 1-.552-.554C2 8.63 2 7.925 2 6.515s0-2.116.337-2.622c.146-.22.333-.408.552-.555C3.393 3 4.096 3 5.5 3h13c1.404 0 2.107 0 2.611.338c.218.147.406.335.552.555C22 4.399 22 5.104 22 6.515c0 1.288 0 1.987-.256 2.485"></path>
                <path d="M18.2 18.2L21 21m-1.4-7.7a6.3 6.3 0 1 0-12.6 0a6.3 6.3 0 0 0 12.6 0"></path>
            </g>
        </svg>
    );
}

export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="currentColor"
                d="M8.5 5.75a.75.75 0 0 0-.75.75l4.345 4.345L5.97 16.97a.75.75 0 1 0 1.06 1.06l6.125-6.125L17.5 16.25a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75z"
            ></path>
        </svg>
    );
}

export function ChevronUpDownIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={props.strokeWidth ?? 2}
                d="m8 16l4 4l4-4M8 8l4-4l4 4"
            ></path>
        </svg>
    );
}

export function EyeIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
                strokeWidth={props.strokeWidth ?? 2}
            >
                <path d="M12 8.25a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0" />
                <path d="M12 3.25c-4.514 0-7.555 2.704-9.32 4.997l-.031.041c-.4.519-.767.996-1.016 1.56c-.267.605-.383 1.264-.383 2.152s.116 1.547.383 2.152c.25.564.617 1.042 1.016 1.56l.032.041C4.445 18.046 7.486 20.75 12 20.75s7.555-2.704 9.32-4.997l.031-.041c.4-.518.767-.996 1.016-1.56c.267-.605.383-1.264.383-2.152s-.116-1.547-.383-2.152c-.25-.564-.617-1.041-1.016-1.56l-.032-.041C19.555 5.954 16.514 3.25 12 3.25M3.87 9.162C5.498 7.045 8.15 4.75 12 4.75s6.501 2.295 8.13 4.412c.44.57.696.91.865 1.292c.158.358.255.795.255 1.546s-.097 1.188-.255 1.546c-.169.382-.426.722-.864 1.292C18.5 16.955 15.85 19.25 12 19.25s-6.501-2.295-8.13-4.412c-.44-.57-.696-.91-.865-1.292c-.158-.358-.255-.795-.255-1.546s.097-1.188.255-1.546c.169-.382.426-.722.864-1.292" />
            </g>
        </svg>
    );
}

export function CircleFilledIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="currentColor"
                d="M7 3.34a10 10 0 1 1-4.995 8.984L2 12l.005-.324A10 10 0 0 1 7 3.34"
            />
        </svg>
    );
}

export function MoneyBagIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M20.943 16.835a15.76 15.76 0 0 0-4.476-8.616c-.517-.503-.775-.754-1.346-.986C14.55 7 14.059 7 13.078 7h-2.156c-.981 0-1.472 0-2.043.233c-.57.232-.83.483-1.346.986a15.76 15.76 0 0 0-4.476 8.616C2.57 19.773 5.28 22 8.308 22h7.384c3.029 0 5.74-2.227 5.25-5.165" />
                <path d="M7.257 4.443c-.207-.3-.506-.708.112-.8c.635-.096 1.294.338 1.94.33c.583-.009.88-.268 1.2-.638C10.845 2.946 11.365 2 12 2s1.155.946 1.491 1.335c.32.37.617.63 1.2.637c.646.01 1.305-.425 1.94-.33c.618.093.319.5.112.8l-.932 1.359c-.4.58-.599.87-1.017 1.035S13.837 7 12.758 7h-1.516c-1.08 0-1.619 0-2.036-.164S8.589 6.38 8.189 5.8z" />
            </g>
        </svg>
    );
}

export function HourglassBottomIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 16 16"
            {...props}
        >
            <path
                fill="currentColor"
                d="M2 1.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-1v1a4.5 4.5 0 0 1-2.557 4.06c-.29.139-.443.377-.443.59v.7c0 .213.154.451.443.59A4.5 4.5 0 0 1 12.5 13v1h1a.5.5 0 0 1 0 1h-11a.5.5 0 1 1 0-1h1v-1a4.5 4.5 0 0 1 2.557-4.06c.29-.139.443-.377.443-.59v-.7c0-.213-.154-.451-.443-.59A4.5 4.5 0 0 1 3.5 3V2h-1a.5.5 0 0 1-.5-.5m2.5.5v1a3.5 3.5 0 0 0 1.989 3.158c.533.256 1.011.791 1.011 1.491v.702s.18.149.5.149s.5-.15.5-.15v-.7c0-.701.478-1.236 1.011-1.492A3.5 3.5 0 0 0 11.5 3V2z"
            />
        </svg>
    );
}

export function UserCheckIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M5.18 15.296c-1.258.738-4.555 2.243-2.547 4.126c.982.92 2.074 1.578 3.448 1.578h7.838c1.374 0 2.467-.658 3.447-1.578c2.009-1.883-1.288-3.389-2.546-4.126a9.61 9.61 0 0 0-9.64 0M14 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m3-1.286S18 6.236 18.5 7c0 0 1.5-3 3.5-4"
                color="currentColor"
            />
        </svg>
    );
}

export function UserMinusIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M5.18 15.296c-1.258.738-4.555 2.243-2.547 4.126c.982.92 2.074 1.578 3.448 1.578h7.838c1.374 0 2.467-.658 3.447-1.578c2.009-1.883-1.288-3.389-2.546-4.126a9.61 9.61 0 0 0-9.64 0M14 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m8-.5h-5"
                color="currentColor"
            />
        </svg>
    );
}

export function AiUserIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            {...props}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                color="currentColor"
            >
                <path d="M13 3.002Q12.295 3 11.5 3C7.022 3 4.782 3 3.391 4.391S2 8.021 2 12.5c0 4.478 0 6.718 1.391 8.109S7.021 22 11.5 22c4.478 0 6.718 0 8.109-1.391S21 16.979 21 12.5q0-.795-.002-1.5" />
                <path d="m18.5 2l.258.697c.338.914.507 1.371.84 1.704c.334.334.791.503 1.705.841L22 5.5l-.697.258c-.914.338-1.371.507-1.704.84c-.334.334-.503.791-.841 1.705L18.5 9l-.258-.697c-.338-.914-.507-1.371-.84-1.704c-.334-.334-.791-.503-1.705-.841L15 5.5l.697-.258c.914-.338 1.371-.507 1.704-.84c.334-.334.503-.791.841-1.705zM7 17.5c2.332-2.442 6.643-2.557 9 0M13.995 10c0 1.38-1.12 2.5-2.503 2.5A2.5 2.5 0 0 1 8.988 10c0-1.38 1.12-2.5 2.504-2.5a2.5 2.5 0 0 1 2.503 2.5" />
            </g>
        </svg>
    );
}

export const NotifyLogoIcon: FC<IconType> = ({ className }) => {
    return (
        <svg
            width="317"
            height="117"
            viewBox="0 0 317 117"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M54.1 116.3C52.7 116.3 51.3001 115.8 50.2001 114.7C48.1001 112.5 48.1 109.1 50.3 107L76.0001 81.9C81.8001 76.2 89.5 73.1 97.6 73.1C108.6 73.1 117.6 64.1 117.6 53.1V31.3C117.6 20.3 108.6 11.3 97.6 11.3H31.2001C20.2001 11.3 11.2001 20.3 11.2001 31.3V53.1C11.2001 64.1 20.2001 73.1 31.2001 73.1H55.5001C58.5001 73.1 61.0001 75.5 61.0001 78.6C61.0001 81.6 58.6001 84.1 55.5001 84.1H31.2001C14.1001 84.1 0.300049 70.2 0.300049 53.2V31.4C0.300049 14.3 14.2001 0.5 31.2001 0.5H97.6C114.7 0.5 128.5 14.4 128.5 31.4V53.2C128.5 70.2999 114.6 84.1 97.6 84.1C92.3 84.1 87.4 86.1001 83.6 89.8L57.9001 114.9C56.9001 115.8 55.5 116.3 54.1 116.3Z"
                fill="#52DD69"
            />
            <path
                d="M85.1001 64.8H43.7001C31.8001 64.8 22.1001 55.1 22.1001 43.2V41.4C22.1001 29.5 31.8001 19.8 43.7001 19.8H85.1001C97.0001 19.8 106.7 29.5 106.7 41.4V43.2C106.7 55.1 97.0001 64.8 85.1001 64.8ZM43.7001 30.7C37.8001 30.7 33.0001 35.5 33.0001 41.4V43.2C33.0001 49.1 37.8001 53.9 43.7001 53.9H85.1001C91.0001 53.9 95.8001 49.1 95.8001 43.2V41.4C95.8001 35.5 91.0001 30.7 85.1001 30.7H43.7001Z"
                fill="#52DD69"
            />
            <path
                d="M151.6 53.8002V10.6001H157.7L181.5 42.6001L178.4 43.3002V10.6001H186.2V53.8002H180L156.6 21.6001L159.5 20.9001V53.8002H151.6Z"
                fill="white"
            />
            <path
                d="M205.9 54.5C202.8 54.5 200 53.8 197.5 52.4C195 51 193 49 191.5 46.5C190 44 189.3 41.2 189.3 38C189.3 34.8 190 32 191.5 29.5C193 27 195 25.1 197.5 23.6C200 22.2 202.8 21.5 206 21.5C209.1 21.5 211.9 22.2 214.4 23.6C216.9 25 218.9 27 220.4 29.4C221.9 31.9 222.6 34.7 222.6 37.9C222.6 41.1 221.8 43.9 220.3 46.4C218.8 48.9 216.8 50.8 214.3 52.3C211.8 53.8 209 54.5 205.9 54.5ZM205.9 47.6C207.6 47.6 209.1 47.2 210.4 46.4C211.7 45.6 212.7 44.5 213.5 43C214.3 41.6 214.6 39.9 214.6 38.1C214.6 36.2 214.2 34.6 213.5 33.2C212.7 31.8 211.7 30.7 210.4 29.8C209.1 29 207.6 28.6 205.9 28.6C204.2 28.6 202.6 29 201.3 29.8C200 30.6 198.9 31.8 198.2 33.2C197.4 34.6 197.1 36.2 197.1 38.1C197.1 39.9 197.5 41.6 198.2 43C199 44.5 200 45.6 201.3 46.4C202.7 47.2 204.2 47.6 205.9 47.6Z"
                fill="white"
            />
            <path
                d="M238.7 54.2001C235.1 54.2001 232.4 53.2002 230.4 51.3002C228.4 49.3002 227.5 46.6001 227.5 43.0001V29.0001H222V22.2001H222.6C224.1 22.2001 225.3 21.8001 226.2 21.0001C227.1 20.2001 227.5 19.0001 227.5 17.5001V15.1001H235.1V22.3002H242.4V29.1001H235.1V42.6001C235.1 43.6001 235.3 44.5002 235.7 45.3002C236.1 46.0002 236.6 46.6001 237.4 47.0001C238.2 47.4001 239.2 47.6001 240.4 47.6001C240.7 47.6001 241 47.6001 241.4 47.5001C241.8 47.5001 242.1 47.4001 242.5 47.4001V53.9001C242 54.0001 241.3 54.1001 240.6 54.1001C239.9 54.1001 239.3 54.2001 238.7 54.2001Z"
                fill="white"
            />
            <path
                d="M248.3 10.6001H255.9V18.7001H248.3V10.6001ZM248.3 22.3002H255.9V53.9001H248.3V22.3002Z"
                fill="white"
            />
            <path
                d="M265.4 53.7999V28.9999H259.8V22.1998H265.4V21.1998C265.4 18.7998 265.9 16.7999 266.9 15.0999C267.9 13.3999 269.3 12.0998 271.1 11.1998C272.9 10.2998 275 9.8999 277.4 9.8999C277.9 9.8999 278.4 9.89988 278.9 9.99988C279.5 10.0999 279.9 10.0998 280.3 10.1998V16.7999C279.9 16.6999 279.6 16.6998 279.2 16.6998C278.9 16.6998 278.6 16.6998 278.3 16.6998C276.6 16.6998 275.3 17.0999 274.4 17.7999C273.5 18.5999 273 19.6999 273 21.2999V22.2999H280V29.0999H273V53.8999H265.4V53.7999Z"
                fill="white"
            />
            <path
                d="M290.3 66.6C289.4 66.6 288.6 66.5 287.8 66.4C287 66.3 286.3 66 285.6 65.7V59.4C286.1 59.5 286.7 59.6 287.4 59.7C288.1 59.7999 288.8 59.9 289.4 59.9C291.1 59.9 292.4 59.5 293.2 58.7C294 57.9 294.7 56.8 295.3 55.5L297.4 50.6L297.3 57L283.5 22.2H291.7L301.3 47.9H298.4L308 22.2H316.2L302.4 57C301.6 59 300.6 60.7 299.4 62.2C298.2 63.6 296.9 64.7 295.4 65.5C294 66.2 292.3 66.6 290.3 66.6Z"
                fill="white"
            />
            <path
                d="M148 101.8L162.9 58.5H173.1L188 101.8H179.4L176.3 92.5H159.6L156.5 101.8H148ZM162 85.6H174.2L167 64H169.2L162 85.6Z"
                fill="white"
            />
            <path
                d="M192.5 101.8V76.9999H186.9V70.1998H192.5V69.1998C192.5 66.7998 193 64.7999 194 63.0999C195 61.3999 196.4 60.0998 198.2 59.1998C200 58.2998 202.1 57.8999 204.5 57.8999C205 57.8999 205.5 57.8999 206 57.9999C206.6 58.0999 207 58.0998 207.4 58.1998V64.7999C207 64.6999 206.7 64.6998 206.3 64.6998C206 64.6998 205.7 64.6998 205.4 64.6998C203.7 64.6998 202.4 65.0999 201.5 65.7999C200.6 66.5999 200.1 67.6999 200.1 69.2999V70.2999H207.1V77.0999H200.1V101.9H192.5V101.8Z"
                fill="white"
            />
            <path
                d="M211.1 101.8V70.1998H218.2V77.1998L217.6 76.1998C218.3 73.7998 219.5 72.1999 221.1 71.2999C222.7 70.3999 224.6 69.8999 226.8 69.8999H228.7V76.5999H226C223.8 76.5999 222.1 77.2999 220.8 78.5999C219.5 79.8999 218.8 81.7998 218.8 84.1998V101.8H211.1Z"
                fill="white"
            />
            <path
                d="M232.8 58.6001H240.4V66.7001H232.8V58.6001ZM232.8 70.2001H240.4V101.8H232.8V70.2001Z"
                fill="white"
            />
            <path
                d="M261.5 102.5C258.4 102.5 255.5 101.8 253.1 100.3C250.6 98.8002 248.6 96.9001 247.2 94.4001C245.8 91.9001 245.1 89.1001 245.1 86.0001C245.1 82.9001 245.8 80.1001 247.2 77.6001C248.6 75.1001 250.6 73.2001 253.1 71.7001C255.6 70.2001 258.4 69.6001 261.5 69.6001C263.7 69.6001 265.8 70.0002 267.8 70.8002C269.7 71.6002 271.4 72.7001 272.8 74.1001C274.2 75.5001 275.2 77.1001 275.8 79.0001L269.1 81.9001C268.5 80.3001 267.5 79.0001 266.2 78.1001C264.8 77.1001 263.2 76.7001 261.5 76.7001C259.8 76.7001 258.4 77.1001 257.1 77.9001C255.8 78.7001 254.8 79.8002 254 81.3002C253.3 82.7002 252.9 84.4001 252.9 86.2001C252.9 88.1001 253.3 89.7001 254 91.1001C254.7 92.5001 255.8 93.7001 257.1 94.5001C258.4 95.3001 259.9 95.7001 261.5 95.7001C263.3 95.7001 264.9 95.2002 266.3 94.3002C267.7 93.3002 268.6 92.0001 269.2 90.4001L275.9 93.4001C275.3 95.2001 274.3 96.8001 272.9 98.2001C271.5 99.6001 269.8 100.7 267.9 101.5C265.9 102.1 263.8 102.5 261.5 102.5Z"
                fill="white"
            />
            <path
                d="M289.9 102.5C287.7 102.5 285.8 102.1 284.2 101.4C282.6 100.7 281.3 99.6 280.4 98.2C279.5 96.8 279.1 95.2 279.1 93.4C279.1 91.7 279.5 90.1 280.3 88.7C281.1 87.3 282.3 86.2 283.9 85.2C285.5 84.3 287.6 83.6 290.1 83.2L300.4 81.5V87.3L291.5 88.8C290 89.1 288.9 89.6 288.1 90.2C287.4 90.9 287 91.8 287 92.9C287 94 287.4 94.8 288.2 95.5C289 96.1 290.1 96.5 291.3 96.5C292.9 96.5 294.3 96.2 295.5 95.5C296.7 94.8 297.7 93.9 298.3 92.7C299 91.5 299.3 90.2 299.3 88.8V80.7C299.3 79.3 298.8 78.2 297.7 77.3C296.6 76.4 295.2 75.9 293.5 75.9C291.9 75.9 290.4 76.3 289.2 77.2C287.9 78.1 287 79.2 286.4 80.7L280.2 77.7C280.8 76 281.8 74.6 283.1 73.4C284.4 72.2 286 71.2 287.8 70.5C289.6 69.8 291.6 69.5 293.7 69.5C296.3 69.5 298.6 70 300.6 70.9C302.6 71.9 304.1 73.2 305.2 74.9C306.3 76.6 306.9 78.5 306.9 80.8V101.8H299.7V96.4L301.3 96.3C300.5 97.7 299.5 98.8 298.4 99.7C297.3 100.6 296 101.3 294.6 101.8C293.2 102.3 291.6 102.5 289.9 102.5Z"
                fill="white"
            />
        </svg>
    );
};
