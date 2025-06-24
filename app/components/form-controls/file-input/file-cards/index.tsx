import { type ComponentType } from "react";
import type { FileCardProps } from "~/components/form-controls/file-input/file-cards/types";

import AvatarFileCard from "~/components/form-controls/file-input/file-cards/avatar-file-card";
import LargeFileCard from "~/components/form-controls/file-input/file-cards/large-file-card";
import TileFileCard from "~/components/form-controls/file-input/file-cards/tile-file-card";

export type FileCardOptions = "large" | "tile" | "avatar";

export const FileCardMap: Record<
    FileCardOptions,
    ComponentType<FileCardProps>
> = {
    large: LargeFileCard,
    tile: TileFileCard,
    avatar: AvatarFileCard,
};

export function renderFileCard({
    type,
    props,
}: {
    type: FileCardOptions;
    props: FileCardProps;
}) {
    const FileCardComponent = FileCardMap[type];

    return <FileCardComponent {...props} />;
}
