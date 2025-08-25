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

export const MessageIcon2: FC<IconType> = ({ className }) => {
    return (
        <svg
            width="19"
            height="18"
            viewBox="0 0 19 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <g filter="url(#filter0_i_6533_16112)">
                <path
                    d="M4.54196 0.75H14.0644L14.2968 0.758789C14.3741 0.764596 14.4515 0.773865 14.5283 0.785156L14.5361 0.786133C14.9812 0.846903 15.4138 0.997053 15.8105 1.23047L15.8134 1.23242C16.028 1.35722 16.2308 1.50506 16.4189 1.67383L16.6025 1.84961C16.8143 2.0666 17.0033 2.31013 17.164 2.5752V2.57617C17.4764 3.09052 17.674 3.67822 17.7392 4.29297L17.7402 4.2959C17.753 4.41338 17.7576 4.53799 17.7607 4.68555V4.6875C17.762 4.74388 17.7617 4.80084 17.7617 4.87305V8.0127C17.7617 8.09377 17.7608 8.17438 17.7597 8.26367C17.7536 8.55609 17.7151 8.84664 17.6455 9.12891L17.6445 9.13379C17.5807 9.40096 17.4898 9.65972 17.375 9.90527V9.90723C17.0908 10.5191 16.6683 11.0398 16.1523 11.4238L16.1513 11.4248C15.7861 11.6979 15.3788 11.895 14.9511 12.0098L14.9482 12.0107C14.8024 12.0506 14.654 12.0804 14.5049 12.0986H14.5019C14.4198 12.109 14.3373 12.1175 14.2549 12.123L14.0117 12.1318C13.4224 12.1345 12.8447 12.2911 12.33 12.584C12.0337 12.7519 11.7615 12.9615 11.5215 13.2061C11.4975 13.2302 11.4653 13.2648 11.455 13.2754L11.4531 13.2773L9.68161 15.1279L8.42087 16.4434C8.211 16.6622 8.00121 16.8811 7.79099 17.0996L7.78903 17.1016C7.78406 17.1068 7.77932 17.1074 7.77732 17.1084H7.77634C7.77391 17.1068 7.76981 17.1044 7.7656 17.0996C7.75711 17.0899 7.74821 17.0734 7.74314 17.0508C7.74001 17.0337 7.7376 17.0165 7.7363 16.999V16.9951L7.69919 16.6611V16.6592L7.65622 16.3281L7.60349 15.9121C7.58957 15.8032 7.57577 15.6941 7.56149 15.585V15.584L7.52536 15.3174L7.49704 15.1006L7.4404 14.6318C7.42156 14.4845 7.39891 14.3232 7.38083 14.1875L7.35251 13.9639C7.32142 13.7216 7.28967 13.4792 7.25876 13.2363V13.2354L7.24411 13.1133L7.22751 12.9727C7.21888 12.9041 7.20572 12.8289 7.20017 12.7949L7.19724 12.7754L7.19235 12.7549C7.15826 12.6 7.07676 12.4526 6.95114 12.3389C6.82472 12.2246 6.66018 12.1506 6.48044 12.1377L6.45407 12.1357H6.44528C6.43507 12.1351 6.42284 12.1341 6.40915 12.1338H4.5195C4.38195 12.1338 4.24122 12.1251 4.09665 12.1104H4.09763C3.88193 12.0879 3.66772 12.0442 3.45896 11.9795H3.45798C2.82067 11.7836 2.23786 11.4063 1.77536 10.8809C1.31259 10.3551 0.987735 9.70081 0.839815 8.98633L0.787081 8.65918C0.761766 8.45102 0.749395 8.24124 0.749971 8.03125V4.73047C0.754553 4.15417 0.87414 3.5866 1.09958 3.06641C1.32496 2.54642 1.65036 2.08745 2.05075 1.71777L2.05368 1.71484C2.52467 1.27559 3.08872 0.975607 3.6904 0.837891H3.69138C3.8469 0.802094 4.00471 0.776817 4.16306 0.763672H4.16501C4.28328 0.75349 4.40669 0.750008 4.54196 0.75Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
            </g>
        </svg>
    );
};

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

export const AiChatIcon: FC<IconType> = ({ className }) => {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M9.77949 1.82271C11.2366 1.72585 12.7598 1.72567 14.2199 1.82271C18.7866 2.12627 22.4103 5.81254 22.7082 10.4223C22.7639 11.2847 22.7639 12.1771 22.7082 13.0395C22.4101 17.6491 18.7865 21.3356 14.2199 21.6391C12.7598 21.7362 11.2366 21.736 9.77949 21.6391C9.2147 21.6016 8.60006 21.4675 8.05879 21.2446C7.8207 21.1465 7.6585 21.0799 7.54024 21.0366C7.45892 21.0925 7.35084 21.1726 7.19356 21.2885C6.40125 21.8727 5.40095 22.282 3.98164 22.2475C3.70775 22.241 3.36914 22.233 3.13106 22.187C2.8444 22.1314 2.48971 21.993 2.26777 21.6147C2.0261 21.2026 2.12324 20.7853 2.21699 20.5229C2.3055 20.2753 2.48033 19.9445 2.63691 19.6479C3.10325 18.7642 3.23293 18.0415 2.98359 17.56C2.15141 16.3037 1.40318 14.7556 1.29219 13.0395C1.23645 12.1771 1.23645 11.2847 1.29219 10.4223C1.5901 5.8126 5.21292 2.12635 9.77949 1.82271ZM15.5002 8.24947C15.0861 8.24947 14.7504 8.58547 14.7502 8.99947V14.9995C14.7502 15.4137 15.086 15.7495 15.5002 15.7495C15.9144 15.7495 16.2502 15.4137 16.2502 14.9995V8.99947C16.2499 8.58547 15.9143 8.24947 15.5002 8.24947ZM10.0002 8.24947C9.37893 8.24947 8.82769 8.64749 8.63106 9.23677L6.78828 14.7631C6.65764 15.1559 6.87018 15.5804 7.26289 15.7114C7.65585 15.8424 8.08112 15.6297 8.21211 15.2368L8.70723 13.7495H11.2932L11.7883 15.2368C11.9193 15.6297 12.3445 15.8424 12.7375 15.7114C13.1302 15.5804 13.3428 15.1559 13.2121 14.7631L11.3703 9.23677C11.1738 8.64733 10.6216 8.24947 10.0002 8.24947ZM10.7932 12.2495H9.20723L10.0002 9.87154L10.7932 12.2495Z"
                fill="currentColor"
            />
        </svg>
    );
};

export const MicIcon: FC<IconType> = ({ className, strokeWidth = 1.5 }) => {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M17 7V11C17 13.7614 14.7614 16 12 16C9.23858 16 7 13.7614 7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7Z"
                stroke="#72796F"
                strokeWidth={strokeWidth}
            />
            <path
                d="M17 7H14M17 11H14"
                stroke="#72796F"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
            />
            <path
                d="M20 11C20 15.4183 16.4183 19 12 19M12 19C7.58172 19 4 15.4183 4 11M12 19V22M12 22H15M12 22H9"
                stroke="#72796F"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
            />
        </svg>
    );
};

export const WhatsappBusinessIcon: FC<IconType> = ({
    className,
    strokeWidth = 1.5,
}) => {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M11.998 22.002C17.522 22.002 22 17.5239 22 12C22 6.47607 17.522 1.99805 11.998 1.99805C6.47411 1.99805 1.99609 6.47607 1.99609 12C1.99609 13.8889 2.43006 15.4979 3.34008 17.005L1.99787 22L6.96849 20.666C8.48148 21.5862 10.0978 22.002 11.998 22.002Z"
                stroke="#72796F"
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
            />
            <path
                d="M9 12H12.7678M9 12V7.5H12.7678C14.0006 7.5 15 8.60383 15 9.7084C15 10.813 14.0006 12 12.7678 12M9 12V16.5H12.7678C14.0006 16.5 15 15.4376 15 14.333C15 13.2284 14.0006 12 12.7678 12"
                stroke="#72796F"
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
            />
        </svg>
    );
};

export const TablerMessageChatbotIcon: FC<IconType> = ({
    className,
    strokeWidth = 1.5,
}) => {
    return (
        <svg
            width="20"
            height="19"
            viewBox="0 0 20 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M7.5 6H7.51M12.5 6H12.51M16 1C16.7956 1 17.5587 1.31607 18.1213 1.87868C18.6839 2.44129 19 3.20435 19 4V12C19 12.7956 18.6839 13.5587 18.1213 14.1213C17.5587 14.6839 16.7956 15 16 15H11L6 18V15H4C3.20435 15 2.44129 14.6839 1.87868 14.1213C1.31607 13.5587 1 12.7956 1 12V4C1 3.20435 1.31607 2.44129 1.87868 1.87868C2.44129 1.31607 3.20435 1 4 1H16Z"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M7.5 10C7.82588 10.3326 8.21485 10.5968 8.64413 10.7772C9.07341 10.9576 9.53436 11.0505 10 11.0505C10.4656 11.0505 10.9266 10.9576 11.3559 10.7772C11.7852 10.5968 12.1741 10.3326 12.5 10"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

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

export const NotifyLogoIcon2: FC<IconType> = ({ className }) => {
    return (
        <svg
            width="143"
            height="54"
            viewBox="0 0 143 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M25.4011 54C24.743 54 24.0848 53.7445 23.5882 53.2382C22.6071 52.2378 22.6239 50.6298 23.6268 49.6487L35.5622 37.9663C38.2671 35.317 41.8422 33.8585 45.627 33.8585C50.7618 33.8585 54.9396 29.6807 54.9396 24.5459V14.3896C54.9396 9.25473 50.7618 5.07696 45.627 5.07696H14.7337C9.59885 5.07696 5.42108 9.25473 5.42108 14.3896V24.5459C5.42108 29.6807 9.59885 33.8585 14.7337 33.8585H26.0496C27.4502 33.8585 28.588 34.9939 28.588 36.397C28.588 37.8 27.4526 38.9354 26.0496 38.9354H14.7337C6.80001 38.9354 0.344116 32.4796 0.344116 24.5459V14.3896C0.344116 6.45589 6.80001 0 14.7337 0H45.627C53.5606 0 60.0165 6.45589 60.0165 14.3896V24.5459C60.0165 32.4796 53.5606 38.9354 45.627 38.9354C43.1753 38.9354 40.8634 39.878 39.1132 41.5945L27.1778 53.2768C26.6836 53.7589 26.0423 54 25.4035 54H25.4011Z"
                fill="#52DD69"
            />
            <path
                d="M39.7978 30.0254H20.5603C15.018 30.0254 10.51 25.5174 10.51 19.9752V19.1386C10.51 13.5964 15.018 9.08838 20.5603 9.08838H39.7978C45.34 9.08838 49.848 13.5964 49.848 19.1386V19.9752C49.848 25.5174 45.34 30.0254 39.7978 30.0254ZM20.5603 14.1629C17.8169 14.1629 15.5846 16.3953 15.5846 19.1386V19.9752C15.5846 22.7186 17.8169 24.9509 20.5603 24.9509H39.7978C42.5412 24.9509 44.7735 22.7186 44.7735 19.9752V19.1386C44.7735 16.3953 42.5412 14.1629 39.7978 14.1629H20.5603Z"
                fill="#52DD69"
            />
            <path
                d="M70.9612 20.7539V1.92859H73.6395L83.9983 15.877L82.6098 16.1542V1.92859H86.045V20.7539H83.3426L73.1332 6.70421L74.3964 6.42698V20.7539H70.9612Z"
                fill="#1F272D"
            />
            <path
                d="M94.6151 21.0577C93.2675 21.0577 92.0429 20.7468 90.9388 20.1224C89.8347 19.5004 88.9596 18.6494 88.3111 17.5694C87.6626 16.4918 87.3396 15.2624 87.3396 13.881C87.3396 12.4997 87.6626 11.2702 88.3111 10.1926C88.9596 9.11506 89.8323 8.26408 90.9267 7.6397C92.0212 7.01774 93.2507 6.70435 94.6151 6.70435C95.9627 6.70435 97.185 7.01533 98.2794 7.6397C99.3739 8.26408 100.247 9.11024 100.895 10.1782C101.544 11.2485 101.869 12.4828 101.869 13.881C101.869 15.2793 101.541 16.4918 100.883 17.5694C100.225 18.647 99.3498 19.498 98.2553 20.1224C97.1609 20.7468 95.9459 21.0577 94.6175 21.0577H94.6151ZM94.6151 18.0251C95.3552 18.0251 96.0085 17.8491 96.5726 17.4947C97.1367 17.1403 97.5827 16.6485 97.913 16.0169C98.2408 15.3853 98.4072 14.6742 98.4072 13.881C98.4072 13.0879 98.2433 12.3599 97.913 11.7452C97.5851 11.1304 97.1392 10.641 96.5726 10.2794C96.0085 9.91783 95.3552 9.73703 94.6151 9.73703C93.875 9.73703 93.1904 9.91783 92.6191 10.2794C92.0453 10.641 91.5945 11.1304 91.2667 11.7452C90.9388 12.3599 90.7749 13.071 90.7749 13.881C90.7749 14.691 90.9388 15.3853 91.2667 16.0169C91.5945 16.6485 92.0453 17.1403 92.6191 17.4947C93.1904 17.8491 93.8558 18.0251 94.6151 18.0251Z"
                fill="#1F272D"
            />
            <path
                d="M108.872 20.9058C107.322 20.9058 106.122 20.4815 105.271 19.6305C104.42 18.7795 103.995 17.579 103.995 16.0289V9.96352H101.621V7.00798H101.874C102.546 7.00798 103.07 6.832 103.441 6.47762C103.81 6.12325 103.998 5.60977 103.998 4.93718V3.87646H107.308V7.01039H110.466V9.96592H107.308V15.8529C107.308 16.3085 107.387 16.6966 107.549 17.0149C107.708 17.3355 107.961 17.579 108.308 17.7477C108.653 17.9165 109.096 18.0008 109.634 18.0008C109.752 18.0008 109.892 17.9936 110.051 17.9743C110.21 17.9574 110.367 17.9406 110.519 17.9237V20.7539C110.282 20.7876 110.012 20.8214 109.709 20.8551C109.405 20.8889 109.128 20.9058 108.875 20.9058H108.872Z"
                fill="#1F272D"
            />
            <path
                d="M113.04 5.46511V1.92859H116.35V5.46511H113.04ZM113.04 20.7514V7.00555H116.35V20.7514H113.04Z"
                fill="#1F272D"
            />
            <path
                d="M120.497 20.7539V9.96354H118.071V7.008H120.497V6.55238C120.497 5.50854 120.711 4.61898 121.14 3.88612C121.569 3.15326 122.172 2.59399 122.946 2.20586C123.72 1.81774 124.638 1.62488 125.701 1.62488C125.904 1.62488 126.126 1.63693 126.372 1.66345C126.615 1.68997 126.822 1.7189 126.991 1.75265V4.60693C126.822 4.57318 126.668 4.55148 126.523 4.54425C126.381 4.53702 126.249 4.5322 126.133 4.5322C125.39 4.5322 124.819 4.69612 124.414 5.02398C124.009 5.35184 123.807 5.86291 123.807 6.55238V7.008H126.863V9.96354H123.807V20.7539H120.497Z"
                fill="#1F272D"
            />
            <path
                d="M131.335 26.3129C130.964 26.3129 130.602 26.284 130.248 26.2237C129.894 26.1635 129.573 26.0598 129.288 25.9079V23.1525C129.508 23.2031 129.773 23.2537 130.084 23.3044C130.395 23.355 130.687 23.3791 130.957 23.3791C131.716 23.3791 132.266 23.2055 132.613 22.8608C132.958 22.5161 133.266 22.0556 133.536 21.4843L134.445 19.3628L134.394 22.1424L128.406 7.00793H131.969L136.164 18.1768H134.901L139.069 7.00793H142.656L136.668 22.1424C136.313 23.0175 135.884 23.7672 135.378 24.3916C134.872 25.0136 134.286 25.4909 133.62 25.8187C132.955 26.1466 132.193 26.3129 131.333 26.3129H131.335Z"
                fill="#1F272D"
            />
            <path
                d="M69.4183 41.6355L75.9128 22.8102H80.3606L86.855 41.6355H83.116L81.7756 37.5927H74.4977L73.1332 41.6355H69.4183ZM75.4837 34.56H80.7897L77.6557 25.1847H78.6152L75.4813 34.56H75.4837Z"
                fill="#1F272D"
            />
            <path
                d="M88.7522 41.6355V30.8451H86.327V27.8896H88.7522V27.434C88.7522 26.3901 88.9668 25.5006 89.3959 24.7677C89.825 24.0349 90.4277 23.4756 91.2015 23.0875C91.9753 22.6993 92.8938 22.5065 93.9569 22.5065C94.1594 22.5065 94.3812 22.5185 94.6271 22.545C94.8706 22.5716 95.0779 22.6005 95.2467 22.6342V25.4885C95.0779 25.4548 94.9236 25.4355 94.779 25.4259C94.6368 25.4186 94.5042 25.4138 94.3885 25.4138C93.646 25.4138 93.0746 25.5777 92.6696 25.908C92.2646 26.2359 92.0621 26.7469 92.0621 27.4364V27.892H95.1189V30.8475H92.0621V41.6379H88.7522V41.6355Z"
                fill="#1F272D"
            />
            <path
                d="M96.8643 41.6355V27.8896H99.9717V30.9464L99.7185 30.4908C100.039 29.4638 100.541 28.7479 101.223 28.3429C101.905 27.9379 102.727 27.7354 103.687 27.7354H104.497V30.6668H103.308C102.366 30.6668 101.606 30.9561 101.035 31.5395C100.461 32.1204 100.177 32.9329 100.177 33.9767V41.6331H96.8667L96.8643 41.6355Z"
                fill="#1F272D"
            />
            <path
                d="M106.314 26.3491V22.8102H109.624V26.3491H106.314ZM106.314 41.6355V27.8896H109.624V41.6355H106.314Z"
                fill="#1F272D"
            />
            <path
                d="M118.8 41.9392C117.435 41.9392 116.208 41.6234 115.123 40.9918C114.036 40.3602 113.18 39.502 112.558 38.4148C111.934 37.3275 111.623 36.1029 111.623 34.7384C111.623 33.374 111.934 32.1517 112.558 31.0741C113.18 29.9965 114.036 29.1455 115.123 28.5212C116.21 27.8992 117.435 27.5858 118.8 27.5858C119.776 27.5858 120.685 27.7594 121.528 28.1041C122.37 28.4489 123.098 28.9214 123.715 29.5192C124.33 30.1171 124.771 30.8282 125.041 31.6551L122.136 32.9183C121.883 32.2264 121.459 31.672 120.861 31.2501C120.263 30.8282 119.576 30.6185 118.802 30.6185C118.076 30.6185 117.433 30.7945 116.869 31.1489C116.304 31.5032 115.861 31.9926 115.543 32.6146C115.222 33.239 115.063 33.9549 115.063 34.7625C115.063 35.5701 115.222 36.2861 115.543 36.9105C115.863 37.5348 116.304 38.0218 116.869 38.3762C117.433 38.7305 118.076 38.9065 118.802 38.9065C119.593 38.9065 120.285 38.6968 120.873 38.2749C121.463 37.8555 121.883 37.2889 122.136 36.5826L125.041 37.8964C124.771 38.6703 124.335 39.367 123.727 39.9817C123.122 40.5965 122.396 41.0762 121.555 41.4209C120.711 41.7656 119.795 41.9392 118.8 41.9392Z"
                fill="#1F272D"
            />
            <path
                d="M131.157 41.9392C130.197 41.9392 129.363 41.7777 128.654 41.4595C127.948 41.1388 127.398 40.6808 127.013 40.083C126.625 39.4851 126.432 38.7908 126.432 37.9977C126.432 37.2046 126.601 36.5609 126.938 35.963C127.276 35.3652 127.796 34.8638 128.505 34.4588C129.211 34.0538 130.106 33.7693 131.183 33.6006L135.682 32.8677V35.3941L131.815 36.0498C131.159 36.168 130.67 36.3777 130.349 36.6815C130.029 36.9852 129.869 37.3806 129.869 37.8699C129.869 38.3593 130.05 38.7161 130.412 38.9933C130.773 39.2705 131.224 39.4104 131.764 39.4104C132.456 39.4104 133.066 39.2633 133.596 38.9692C134.127 38.6751 134.539 38.2653 134.833 37.7446C135.127 37.2214 135.274 36.6501 135.274 36.0257V32.4868C135.274 31.8962 135.043 31.4044 134.58 31.009C134.117 30.6137 133.505 30.416 132.748 30.416C132.041 30.416 131.412 30.6064 130.865 30.9849C130.318 31.3634 129.918 31.8648 129.665 32.4892L126.96 31.1754C127.23 30.4522 127.654 29.823 128.235 29.2926C128.816 28.7622 129.503 28.3452 130.294 28.0414C131.084 27.7377 131.945 27.5858 132.871 27.5858C133.999 27.5858 134.992 27.7931 135.853 28.2054C136.713 28.6176 137.381 29.1914 137.861 29.9242C138.341 30.6571 138.582 31.5129 138.582 32.4892V41.6355H135.448V39.285L136.154 39.2344C135.8 39.825 135.378 40.3168 134.891 40.7122C134.402 41.1075 133.847 41.4113 133.223 41.621C132.598 41.8307 131.909 41.9368 131.152 41.9368L131.157 41.9392Z"
                fill="#1F272D"
            />
            <path
                d="M73.2513 50.7793L74.001 45.401H74.6519L76.2551 48.2963L75.8573 48.2818L78.3259 45.401H78.9816L78.2318 50.7793H77.5231L78.1451 46.3026L78.391 46.3822L75.9947 49.1906H75.9369L74.3554 46.3098L74.5941 46.3026L73.9649 50.7793H73.2489H73.2513Z"
                fill="#1F272D"
            />
            <path
                d="M81.3103 50.8662C80.9487 50.8662 80.6305 50.7842 80.3581 50.6203C80.0832 50.4564 79.8687 50.2322 79.712 49.9453C79.5553 49.6584 79.4781 49.333 79.4781 48.9666C79.4781 48.6725 79.5264 48.3952 79.6252 48.1373C79.7241 47.8769 79.8663 47.6455 80.0519 47.443C80.2375 47.2405 80.4521 47.0838 80.6956 46.9705C80.9391 46.8572 81.2066 46.8018 81.5007 46.8018C81.8672 46.8018 82.1757 46.8837 82.4313 47.0476C82.6868 47.2116 82.8821 47.4237 83.0171 47.6865C83.1521 47.9493 83.2196 48.2337 83.2196 48.5423C83.2196 48.6243 83.2124 48.711 83.1979 48.8026C83.1834 48.8943 83.169 48.9714 83.1545 49.0341H79.9627L79.9989 48.4579H82.8074L82.4674 48.711C82.5301 48.4651 82.5253 48.2458 82.453 48.0505C82.3807 47.8552 82.2601 47.6985 82.0914 47.5804C81.9226 47.4623 81.7225 47.4044 81.4935 47.4044C81.1994 47.4044 80.9559 47.4743 80.7607 47.6166C80.5654 47.7588 80.4183 47.9565 80.3195 48.2096C80.2207 48.4627 80.1724 48.752 80.1724 49.0799C80.1724 49.3209 80.2231 49.5307 80.3267 49.7091C80.4304 49.8875 80.5678 50.0225 80.7414 50.1165C80.9149 50.2105 81.1078 50.2563 81.3175 50.2563C81.5827 50.2563 81.8093 50.196 81.9998 50.0731C82.1902 49.9502 82.3445 49.7959 82.465 49.6078L83.0219 49.9116C82.9303 50.09 82.8001 50.2515 82.6314 50.3985C82.4626 50.5456 82.2649 50.6613 82.0383 50.7457C81.8117 50.8301 81.5682 50.871 81.3103 50.871V50.8662Z"
                fill="#1F272D"
            />
            <path
                d="M85.2591 50.8661C85.0035 50.8661 84.7697 50.8203 84.5552 50.7335C84.3406 50.6443 84.1598 50.519 84.0103 50.3551C83.8609 50.1911 83.7572 50.0007 83.6993 49.7837L84.2562 49.5595C84.343 49.7861 84.478 49.9645 84.6636 50.0947C84.8493 50.2249 85.0614 50.29 85.3025 50.29C85.5435 50.29 85.7195 50.2321 85.8618 50.1188C86.004 50.0055 86.0739 49.8657 86.0739 49.6969C86.0739 49.5716 86.0281 49.4703 85.9365 49.3908C85.8449 49.3112 85.7171 49.2509 85.5532 49.2076L84.9818 49.0485C84.6877 48.9665 84.4635 48.8387 84.3068 48.6627C84.1501 48.4867 84.073 48.277 84.073 48.0311C84.073 47.8045 84.1381 47.5996 84.2683 47.414C84.3985 47.2284 84.572 47.0813 84.7914 46.9704C85.0108 46.8595 85.2519 46.8041 85.517 46.8041C85.8738 46.8041 86.18 46.8933 86.4379 47.0741C86.6959 47.2549 86.8622 47.4984 86.9393 47.8069L86.3752 48.0311C86.3077 47.8238 86.1968 47.6647 86.0401 47.5538C85.8835 47.4429 85.7002 47.3875 85.4881 47.3875C85.276 47.3875 85.0952 47.4405 84.9602 47.5466C84.8252 47.6526 84.7576 47.7876 84.7576 47.9516C84.7576 48.0769 84.7986 48.1782 84.8758 48.2553C84.9553 48.3325 85.0735 48.3951 85.2326 48.4434L85.8449 48.6314C86.139 48.7182 86.3632 48.8484 86.5199 49.0243C86.6766 49.2003 86.7537 49.41 86.7537 49.6559C86.7537 49.8825 86.6886 50.0875 86.5585 50.2683C86.4283 50.4491 86.2499 50.5961 86.0209 50.7046C85.7918 50.8131 85.5363 50.8661 85.2518 50.8661H85.2591Z"
                fill="#1F272D"
            />
            <path
                d="M88.9474 50.8661C88.6919 50.8661 88.458 50.8203 88.2435 50.7335C88.0289 50.6443 87.8481 50.519 87.6987 50.3551C87.5492 50.1911 87.4456 50.0007 87.3877 49.7837L87.9446 49.5595C88.0314 49.7861 88.1664 49.9645 88.352 50.0947C88.5376 50.2249 88.7497 50.29 88.9908 50.29C89.2319 50.29 89.4079 50.2321 89.5501 50.1188C89.6923 50.0055 89.7622 49.8657 89.7622 49.6969C89.7622 49.5716 89.7164 49.4703 89.6248 49.3908C89.5332 49.3112 89.4054 49.2509 89.2415 49.2076L88.6702 49.0485C88.3761 48.9665 88.1519 48.8387 87.9952 48.6627C87.8385 48.4867 87.7614 48.277 87.7614 48.0311C87.7614 47.8045 87.8264 47.5996 87.9566 47.414C88.0868 47.2284 88.2604 47.0813 88.4797 46.9704C88.6991 46.8595 88.9402 46.8041 89.2054 46.8041C89.5622 46.8041 89.8683 46.8933 90.1263 47.0741C90.3842 47.2549 90.5505 47.4984 90.6277 47.8069L90.0636 48.0311C89.9961 47.8238 89.8852 47.6647 89.7285 47.5538C89.5718 47.4429 89.3886 47.3875 89.1764 47.3875C88.9643 47.3875 88.7835 47.4405 88.6485 47.5466C88.5135 47.6526 88.446 47.7876 88.446 47.9516C88.446 48.0769 88.487 48.1782 88.5641 48.2553C88.6437 48.3325 88.7618 48.3951 88.9209 48.4434L89.5332 48.6314C89.8273 48.7182 90.0515 48.8484 90.2082 49.0243C90.3649 49.2003 90.4421 49.41 90.4421 49.6559C90.4421 49.8825 90.377 50.0875 90.2468 50.2683C90.1166 50.4491 89.9382 50.5961 89.7092 50.7046C89.4802 50.8131 89.2246 50.8661 88.9402 50.8661H88.9474Z"
                fill="#1F272D"
            />
            <path
                d="M92.4214 50.8661C92.1996 50.8661 91.9947 50.8276 91.8042 50.748C91.6138 50.6684 91.4619 50.5503 91.3462 50.3936C91.2305 50.2369 91.1726 50.0417 91.1726 49.8054C91.1726 49.5692 91.2305 49.3787 91.3414 49.2027C91.4547 49.0267 91.6162 48.8821 91.8259 48.7688C92.0356 48.6555 92.2815 48.5784 92.566 48.535L94.039 48.2963L93.9811 48.8604L92.6817 49.0846C92.4358 49.128 92.2406 49.21 92.0959 49.3257C91.9513 49.4438 91.8789 49.5909 91.8789 49.7693C91.8789 49.9332 91.9392 50.0609 92.0622 50.155C92.1851 50.249 92.3442 50.2948 92.5419 50.2948C92.7685 50.2948 92.9734 50.2417 93.159 50.1357C93.3447 50.0296 93.499 49.8874 93.6219 49.7066C93.7448 49.5258 93.8196 49.3281 93.8485 49.1111L93.9715 48.1878C94.0004 48.0143 93.9787 47.872 93.9064 47.7587C93.834 47.6454 93.7352 47.561 93.6074 47.5056C93.4797 47.4501 93.3447 47.4236 93.2 47.4236C92.9638 47.4236 92.754 47.4839 92.5684 47.6044C92.3828 47.725 92.2406 47.8768 92.1393 48.06L91.5752 47.7201C91.6716 47.5418 91.8018 47.3851 91.9682 47.2476C92.1345 47.1102 92.3273 47.0018 92.5467 46.9222C92.7661 46.8426 92.9975 46.8041 93.2434 46.8041C93.5327 46.8041 93.7906 46.8643 94.0197 46.9849C94.2487 47.1054 94.4223 47.2717 94.5404 47.4839C94.6585 47.696 94.6971 47.9419 94.6585 48.2192L94.2969 50.7818H93.634L93.7352 50.0465L93.8798 50.1116C93.7786 50.2659 93.6532 50.3984 93.5038 50.5117C93.3543 50.625 93.188 50.7118 93.0048 50.7745C92.8215 50.8372 92.6263 50.8685 92.419 50.8685L92.4214 50.8661Z"
                fill="#1F272D"
            />
            <path
                d="M97.033 52.3679C96.7437 52.3679 96.4858 52.3221 96.2616 52.2353C96.035 52.1461 95.8493 52.0232 95.7023 51.8665C95.5552 51.7098 95.454 51.5314 95.3961 51.3289L96.0326 51.0975C96.0808 51.2711 96.1917 51.4181 96.3676 51.5386C96.5436 51.6592 96.7847 51.7194 97.0933 51.7194C97.3006 51.7194 97.4983 51.6809 97.6863 51.6013C97.8743 51.5218 98.0334 51.406 98.1636 51.2518C98.2938 51.0975 98.3733 50.9046 98.4023 50.6756L98.5325 49.7451L98.7205 49.8825C98.571 50.1476 98.3661 50.3477 98.1033 50.4851C97.8406 50.6226 97.5561 50.6901 97.2475 50.6901C96.9197 50.6901 96.6208 50.6153 96.3484 50.4635C96.0759 50.3116 95.8614 50.0994 95.7071 49.827C95.5504 49.5546 95.4733 49.2412 95.4733 48.8844C95.4733 48.5951 95.5239 48.3251 95.6251 48.072C95.7264 47.8189 95.8686 47.5995 96.0542 47.4115C96.2399 47.2235 96.4544 47.0764 96.7003 46.9679C96.9462 46.8594 97.2138 46.8064 97.5007 46.8064C97.8237 46.8064 98.1082 46.8763 98.3589 47.0161C98.6096 47.1559 98.8049 47.3488 98.9447 47.5947L98.829 47.761L98.9447 46.8956H99.6149L99.0869 50.6997C99.0435 51.0324 98.9254 51.3241 98.7301 51.5772C98.5349 51.8303 98.2914 52.0256 97.9997 52.1654C97.708 52.3052 97.3874 52.3752 97.0354 52.3752L97.033 52.3679ZM97.3151 50.0368C97.5706 50.0368 97.7996 49.9717 98.0045 49.8415C98.2094 49.7113 98.3733 49.5402 98.4963 49.328C98.6192 49.1159 98.6795 48.8869 98.6795 48.641C98.6795 48.4144 98.6313 48.2118 98.5349 48.031C98.4384 47.8502 98.3058 47.708 98.1347 47.6043C97.9635 47.5007 97.7634 47.4501 97.532 47.4501C97.3006 47.4501 97.0667 47.5127 96.8618 47.6381C96.6545 47.7635 96.4906 47.9298 96.3676 48.1395C96.2447 48.3493 96.1844 48.5879 96.1844 48.8579C96.1844 49.0797 96.2326 49.2798 96.3315 49.4582C96.4303 49.6366 96.5653 49.7764 96.7365 49.8801C96.9076 49.9837 97.1005 50.0368 97.3175 50.0368H97.3151Z"
                fill="#1F272D"
            />
            <path
                d="M102.059 50.8662C101.698 50.8662 101.38 50.7842 101.107 50.6203C100.832 50.4564 100.618 50.2322 100.461 49.9453C100.304 49.6584 100.227 49.333 100.227 48.9666C100.227 48.6725 100.275 48.3952 100.374 48.1373C100.473 47.8769 100.615 47.6455 100.801 47.443C100.987 47.2405 101.201 47.0838 101.445 46.9705C101.688 46.8572 101.956 46.8018 102.25 46.8018C102.616 46.8018 102.925 46.8837 103.18 47.0476C103.436 47.2116 103.631 47.4237 103.766 47.6865C103.901 47.9493 103.969 48.2337 103.969 48.5423C103.969 48.6243 103.961 48.711 103.947 48.8026C103.932 48.8943 103.918 48.9714 103.904 49.0341H100.712L100.748 48.4579H103.556L103.216 48.711C103.279 48.4651 103.274 48.2458 103.202 48.0505C103.13 47.8552 103.009 47.6985 102.84 47.5804C102.672 47.4623 102.472 47.4044 102.243 47.4044C101.948 47.4044 101.705 47.4743 101.51 47.6166C101.314 47.7588 101.167 47.9565 101.069 48.2096C100.97 48.4627 100.921 48.752 100.921 49.0799C100.921 49.3209 100.972 49.5307 101.076 49.7091C101.179 49.8875 101.317 50.0225 101.49 50.1165C101.664 50.2105 101.857 50.2563 102.067 50.2563C102.332 50.2563 102.558 50.196 102.749 50.0731C102.939 49.9502 103.094 49.7959 103.214 49.6078L103.771 49.9116C103.679 50.09 103.549 50.2515 103.38 50.3985C103.212 50.5456 103.014 50.6613 102.787 50.7457C102.561 50.8301 102.317 50.871 102.059 50.871V50.8662Z"
                fill="#1F272D"
            />
            <path
                d="M105.878 50.7793L106.628 45.401H108.303C108.8 45.401 109.229 45.5022 109.593 45.7072C109.957 45.9121 110.236 46.1941 110.437 46.5509C110.637 46.9101 110.735 47.3248 110.735 47.7973C110.735 48.2312 110.668 48.6289 110.533 48.993C110.398 49.357 110.203 49.6728 109.945 49.938C109.687 50.2056 109.378 50.4129 109.017 50.5599C108.655 50.707 108.25 50.7793 107.797 50.7793H105.875H105.878ZM106.678 50.1284H107.811C108.139 50.1284 108.436 50.073 108.698 49.9621C108.964 49.8512 109.193 49.6945 109.388 49.4896C109.583 49.2847 109.733 49.0436 109.839 48.7639C109.945 48.4843 109.998 48.1757 109.998 47.8406C109.998 47.4742 109.928 47.156 109.786 46.8884C109.643 46.6184 109.441 46.4111 109.178 46.2664C108.915 46.1218 108.602 46.0495 108.236 46.0495H107.254L106.676 50.1284H106.678Z"
                fill="#1F272D"
            />
            <path
                d="M113.127 50.8662C112.765 50.8662 112.447 50.7842 112.175 50.6203C111.9 50.4564 111.685 50.2322 111.529 49.9453C111.372 49.6584 111.295 49.333 111.295 48.9666C111.295 48.6725 111.343 48.3952 111.442 48.1373C111.541 47.8769 111.683 47.6455 111.869 47.443C112.054 47.2405 112.269 47.0838 112.512 46.9705C112.756 46.8572 113.023 46.8018 113.317 46.8018C113.684 46.8018 113.992 46.8837 114.248 47.0476C114.503 47.2116 114.699 47.4237 114.834 47.6865C114.969 47.9493 115.036 48.2337 115.036 48.5423C115.036 48.6243 115.029 48.711 115.015 48.8026C115 48.8943 114.986 48.9714 114.971 49.0341H111.779L111.816 48.4579H114.624L114.284 48.711C114.347 48.4651 114.342 48.2458 114.27 48.0505C114.197 47.8552 114.077 47.6985 113.908 47.5804C113.739 47.4623 113.539 47.4044 113.31 47.4044C113.016 47.4044 112.773 47.4743 112.577 47.6166C112.382 47.7588 112.235 47.9565 112.136 48.2096C112.037 48.4627 111.989 48.752 111.989 49.0799C111.989 49.3209 112.04 49.5307 112.143 49.7091C112.247 49.8875 112.384 50.0225 112.558 50.1165C112.732 50.2105 112.924 50.2563 113.134 50.2563C113.399 50.2563 113.626 50.196 113.816 50.0731C114.007 49.9502 114.161 49.7959 114.282 49.6078L114.839 49.9116C114.747 50.09 114.617 50.2515 114.448 50.3985C114.279 50.5456 114.082 50.6613 113.855 50.7457C113.628 50.8301 113.385 50.871 113.127 50.871V50.8662Z"
                fill="#1F272D"
            />
            <path
                d="M115.617 50.7793L116.381 45.3142H117.068L116.304 50.7793H115.617Z"
                fill="#1F272D"
            />
            <path
                d="M117.343 50.7793L117.893 46.8884H118.57L118.028 50.7793H117.341H117.343ZM117.98 46.2664L118.095 45.401H118.782L118.667 46.2664H117.98Z"
                fill="#1F272D"
            />
            <path
                d="M120.145 50.7792L119.178 46.8883H119.894L120.651 50.1813H120.398L122.088 46.8883H122.869L120.791 50.7792H120.147H120.145Z"
                fill="#1F272D"
            />
            <path
                d="M124.802 50.8662C124.44 50.8662 124.122 50.7842 123.85 50.6203C123.575 50.4564 123.36 50.2322 123.204 49.9453C123.047 49.6584 122.97 49.333 122.97 48.9666C122.97 48.6725 123.018 48.3952 123.117 48.1373C123.216 47.8769 123.358 47.6455 123.544 47.443C123.729 47.2405 123.944 47.0838 124.187 46.9705C124.431 46.8572 124.698 46.8018 124.992 46.8018C125.359 46.8018 125.667 46.8837 125.923 47.0476C126.179 47.2116 126.374 47.4237 126.509 47.6865C126.644 47.9493 126.711 48.2337 126.711 48.5423C126.711 48.6243 126.704 48.711 126.69 48.8026C126.675 48.8943 126.661 48.9714 126.646 49.0341H123.454L123.491 48.4579H126.299L125.959 48.711C126.022 48.4651 126.017 48.2458 125.945 48.0505C125.872 47.8552 125.752 47.6985 125.583 47.5804C125.414 47.4623 125.214 47.4044 124.985 47.4044C124.691 47.4044 124.448 47.4743 124.252 47.6166C124.057 47.7588 123.91 47.9565 123.811 48.2096C123.712 48.4627 123.664 48.752 123.664 49.0799C123.664 49.3209 123.715 49.5307 123.818 49.7091C123.922 49.8875 124.059 50.0225 124.233 50.1165C124.407 50.2105 124.599 50.2563 124.809 50.2563C125.074 50.2563 125.301 50.196 125.491 50.0731C125.682 49.9502 125.836 49.7959 125.957 49.6078L126.514 49.9116C126.422 50.09 126.292 50.2515 126.123 50.3985C125.954 50.5456 125.757 50.6613 125.53 50.7457C125.303 50.8301 125.06 50.871 124.802 50.871V50.8662Z"
                fill="#1F272D"
            />
            <path
                d="M127.292 50.7793L127.842 46.8884H128.505L128.404 47.6044L128.338 47.5031C128.464 47.2813 128.628 47.1174 128.83 47.0089C129.033 46.9004 129.269 46.8474 129.537 46.8474H129.775L129.681 47.4838H129.341C129.066 47.4838 128.835 47.5706 128.649 47.7466C128.461 47.9226 128.341 48.1853 128.288 48.5373L127.977 50.7817H127.29L127.292 50.7793Z"
                fill="#1F272D"
            />
            <path
                d="M131.776 50.8662C131.414 50.8662 131.096 50.7842 130.824 50.6203C130.549 50.4564 130.335 50.2322 130.178 49.9453C130.021 49.6584 129.944 49.333 129.944 48.9666C129.944 48.6725 129.992 48.3952 130.091 48.1373C130.19 47.8769 130.332 47.6455 130.518 47.443C130.703 47.2405 130.918 47.0838 131.161 46.9705C131.405 46.8572 131.672 46.8018 131.967 46.8018C132.333 46.8018 132.642 46.8837 132.897 47.0476C133.153 47.2116 133.348 47.4237 133.483 47.6865C133.618 47.9493 133.685 48.2337 133.685 48.5423C133.685 48.6243 133.678 48.711 133.664 48.8026C133.649 48.8943 133.635 48.9714 133.62 49.0341H130.429L130.465 48.4579H133.273L132.933 48.711C132.996 48.4651 132.991 48.2458 132.919 48.0505C132.846 47.8552 132.726 47.6985 132.557 47.5804C132.388 47.4623 132.188 47.4044 131.959 47.4044C131.665 47.4044 131.422 47.4743 131.226 47.6166C131.031 47.7588 130.884 47.9565 130.785 48.2096C130.686 48.4627 130.638 48.752 130.638 49.0799C130.638 49.3209 130.689 49.5307 130.793 49.7091C130.896 49.8875 131.034 50.0225 131.207 50.1165C131.381 50.2105 131.574 50.2563 131.783 50.2563C132.049 50.2563 132.275 50.196 132.466 50.0731C132.656 49.9502 132.81 49.7959 132.931 49.6078L133.488 49.9116C133.396 50.09 133.266 50.2515 133.097 50.3985C132.928 50.5456 132.731 50.6613 132.504 50.7457C132.278 50.8301 132.034 50.871 131.776 50.871V50.8662Z"
                fill="#1F272D"
            />
            <path
                d="M136.185 50.8661C135.833 50.8661 135.52 50.7865 135.248 50.625C134.973 50.4635 134.761 50.2417 134.609 49.9597C134.457 49.6776 134.382 49.357 134.382 48.9954C134.382 48.6868 134.433 48.3999 134.536 48.1323C134.64 47.8647 134.787 47.6333 134.978 47.4356C135.168 47.238 135.39 47.0837 135.643 46.9704C135.896 46.8571 136.168 46.8016 136.463 46.8016C136.805 46.8016 137.099 46.8715 137.347 47.0138C137.596 47.156 137.786 47.3465 137.921 47.5875L137.805 47.7249L138.138 45.3142H138.825L138.068 50.7793H137.403L137.511 49.95L137.692 50.0585C137.543 50.3189 137.333 50.519 137.065 50.6588C136.795 50.7986 136.504 50.8685 136.193 50.8685L136.185 50.8661ZM136.258 50.2152C136.523 50.2152 136.761 50.1453 136.976 50.0055C137.191 49.8656 137.359 49.6824 137.482 49.4534C137.605 49.2244 137.665 48.9761 137.665 48.7061C137.665 48.465 137.615 48.2505 137.514 48.0648C137.412 47.8768 137.273 47.7273 137.094 47.6165C136.916 47.5056 136.711 47.4501 136.479 47.4501C136.214 47.4501 135.976 47.52 135.766 47.6598C135.554 47.7997 135.39 47.9853 135.272 48.2167C135.154 48.4481 135.096 48.7037 135.096 48.9809C135.096 49.2172 135.144 49.4269 135.243 49.6125C135.342 49.7981 135.479 49.9452 135.655 50.0537C135.831 50.1622 136.031 50.2152 136.258 50.2152Z"
                fill="#1F272D"
            />
        </svg>
    );
};

export function RefreshIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 16 16"
            className="seize-4"
            {...props}
        >
            <path
                fill="currentColor"
                d="M13.836 2.477a.75.75 0 0 1 .75.75v3.182a.75.75 0 0 1-.75.75h-3.182a.75.75 0 0 1 0-1.5h1.37l-.84-.841a4.5 4.5 0 0 0-7.08.932.75.75 0 0 1-1.3-.75 6 6 0 0 1 9.44-1.242l.842.84V3.227a.75.75 0 0 1 .75-.75Zm-.911 7.5A.75.75 0 0 1 13.199 11a6 6 0 0 1-9.44 1.241l-.84-.84v1.371a.75.75 0 0 1-1.5 0V9.591a.75.75 0 0 1 .75-.75H5.35a.75.75 0 0 1 0 1.5H3.98l.841.841a4.5 4.5 0 0 0 7.08-.932.75.75 0 0 1 1.025-.273Z"
            />
        </svg>
    );
}
