const PATHS = {
    home: '/',
    transfers: '/transfers',
    profile: '/profile',
    sendAgain: '/send-again',
    transferSuccess: '/transfer-success',
} as const;

const LABELS = {
    home: 'Home',
    transfers: 'Transfers',
    profile: 'Profile',
    sendAgain: 'Enviar Dinero',
    transferSuccess: 'Transferencia Exitosa',
} as const;

// 3. Define la Constante de Rutas (El objeto principal de exportación)
export const AppRoutes = {
    PATHS,
    LABELS,
    toSendAgain: (userId: string) => {
        // Usamos query parameters para rutas de cliente si no queremos una carpeta dinámica
        // En Next.js, lo más común es pasar el ID en el URL:
        // return `/send-again/${userId}`;

        // Opción con Query Parameter (más simple si es temporal):
        return `${PATHS.sendAgain}?userId=${userId}`;
    },

    // 5. Array para la Barra de Navegación (MobileNavBar)
    // Ideal para iterar sobre los elementos de la barra de navegación
    NAV_LINKS: [
        {
            path: PATHS.home,
            label: LABELS.home,
            icon: 'transaction',
        },
        {
            path: PATHS.transfers,
            label: LABELS.transfers,
            icon: 'list-transaction',
        },
        {
            path: PATHS.profile,
            label: LABELS.profile,
            icon: 'profile',
        },
    ],
} as const;

// Exporta los Tipos de Rutas (Muy útil)
export type AppPath = (typeof PATHS)[keyof typeof PATHS];
export type NavLink = (typeof AppRoutes.NAV_LINKS)[number];