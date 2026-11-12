export interface TokenPayload {
    id: string;
    companyId: string;
    name: string;
    email: string;
    sedeId: string;
    roles: string[];
    permissions: string[];
}

export interface RefreshTokenPayload {
    id: string;
    type: string;
}