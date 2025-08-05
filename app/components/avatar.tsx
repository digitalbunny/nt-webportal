import { twMerge } from "tailwind-merge";

export type AvatarProps = {
    name: string;
    url?: string;
    size?: number;
    className?: string;
    avatarClassName?: string;
};

const Avatar = ({
    avatarClassName,
    name,
    url,
    size = 40,
    className,
}: AvatarProps) => {
    const getInitials = (name: string) => {
        const nameParts = name.trim().split(" ");
        if (nameParts.length > 1) {
            return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
        }
        return nameParts[0][0].toUpperCase();
    };

    return (
        <div
            className={twMerge(
                "bg-primary-950 flex items-center justify-center rounded-full text-white",
                className
            )}
            style={{
                fontSize: `${size / 2}px`,
                height: `${size}px`,
                width: `${size}px`,
            }}
        >
            {url ? (
                <img
                    src={url}
                    alt={name}
                    className={twMerge(
                        "h-full w-full rounded-full object-cover",
                        avatarClassName
                    )}
                />
            ) : (
                <span>{getInitials(name)}</span>
            )}
        </div>
    );
};

export default Avatar;
