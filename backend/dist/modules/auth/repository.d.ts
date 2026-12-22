export declare const findAdminByEmail: (email: string) => import(".prisma/client").Prisma.Prisma__AdminClient<{
    id: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
} | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const createRefreshToken: (data: {
    token: string;
    adminId: string;
    expiresAt: Date;
}) => import(".prisma/client").Prisma.Prisma__RefreshTokenClient<{
    adminId: string;
    id: string;
    createdAt: Date;
    token: string;
    expiresAt: Date;
    revokedAt: Date | null;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const findRefreshToken: (token: string) => import(".prisma/client").Prisma.Prisma__RefreshTokenClient<({
    admin: {
        id: string;
        email: string;
        passwordHash: string;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    adminId: string;
    id: string;
    createdAt: Date;
    token: string;
    expiresAt: Date;
    revokedAt: Date | null;
}) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const revokeRefreshToken: (token: string) => import(".prisma/client").Prisma.Prisma__RefreshTokenClient<{
    adminId: string;
    id: string;
    createdAt: Date;
    token: string;
    expiresAt: Date;
    revokedAt: Date | null;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const revokeAllRefreshTokensForAdmin: (adminId: string) => import(".prisma/client").Prisma.PrismaPromise<import(".prisma/client").Prisma.BatchPayload>;
export declare const deleteExpiredRefreshTokens: () => import(".prisma/client").Prisma.PrismaPromise<import(".prisma/client").Prisma.BatchPayload>;
//# sourceMappingURL=repository.d.ts.map