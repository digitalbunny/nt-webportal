export type ApiKeyResponse = {
    id: string;
    token: string;
    name: string;
    description: string;
    createdAt: string;
    createdBy: string;
    lastUsed: string | null;
};
