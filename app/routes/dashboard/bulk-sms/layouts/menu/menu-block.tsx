import {
    ActiveMenuVariants,
    type Menu,
    type MenuLink,
    MenuVariants,
} from "~/routes/dashboard/bulk-sms/layouts/menu/common";
import { Link, useLocation } from "react-router";
import { type ReactNode, useState } from "react";
import { cn } from "~/utils/cn";
import { Collapsible } from "radix-ui";

type BlockHeaderProps = {
    text: string;
    className?: string;
};

const BlockHeader = ({ text, className }: BlockHeaderProps) => {
    return (
        <h5
            className={cn(
                "text-xs font-medium text-gray-400 uppercase",
                "px-6 tracking-wider",
                className
            )}
        >
            {text}
        </h5>
    );
};

type BlockLinkProps = {
    link: MenuLink;
    disabled?: boolean;
    className?: string;
};

const BlockLink = ({ link, disabled = false, className }: BlockLinkProps) => {
    const location = useLocation();
    const isActive = link.pattern.test(location.pathname);
    const intent = link.intent || "primary";

    const WrapperComponent = disabled ? "button" : Link;
    const WrapperProps = disabled ? { to: "" } : { to: link.link };

    return (
        <WrapperComponent
            {...WrapperProps}
            className={cn("relative flex w-full items-center space-x-4")}
        >
            <div
                className={cn(
                    MenuVariants({
                        active: isActive,
                        intent,
                    }),
                    className
                )}
            >
                {link.icon}
                <span>{link.name}</span>

                {isActive && (
                    <div className="absolute inset-y-0 right-0 z-10 px-2 py-1.5">
                        <div className={ActiveMenuVariants({ intent })} />
                    </div>
                )}
            </div>
        </WrapperComponent>
    );
};

type BlockLinkGroupProps = {
    menu: Menu;
    children: ReactNode;
    className?: string;
};

const BlockLinkGroup = ({ menu, children, className }: BlockLinkGroupProps) => {
    const [open, setOpen] = useState<boolean>(false);

    return (
        <Collapsible.Root
            open={open}
            onOpenChange={setOpen}
            className={cn(
                "w-4/5 space-y-2 overflow-hidden rounded-xl px-1.5 py-1",
                open && "bg-primary-900/60",
                className
            )}
        >
            <Collapsible.Trigger>{children}</Collapsible.Trigger>
            <Collapsible.Content>
                {menu.group?.map((link, index) => (
                    <BlockLink
                        link={link}
                        key={index}
                        className="rounded-2xl"
                    ></BlockLink>
                ))}
            </Collapsible.Content>
        </Collapsible.Root>
    );
};

type MenuBlockProps = {
    children: ReactNode;
};

const MenuBlock = ({ children }: MenuBlockProps) => {
    return <div className="space-y-4">{children}</div>;
};

MenuBlock.Header = BlockHeader;
MenuBlock.Link = BlockLink;
MenuBlock.LinkGroup = BlockLinkGroup;

export default MenuBlock;
