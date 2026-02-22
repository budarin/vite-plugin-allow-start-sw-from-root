import type { Plugin } from 'vite';

export function allowStartSwFromRootPlugin(pathToSw: string): Plugin {
    const swPath = pathToSw.startsWith('/') ? pathToSw : `/${pathToSw}`;

    return {
        name: 'vite-plugin-allow-start-sw-from-root',
        apply: 'serve',

        configureServer: (server) => {
            server.middlewares.use((req, res, next) => {
                const pathname = req.url?.split('?')[0] ?? '';
                if (pathname === swPath) {
                    res.setHeader('Service-Worker-Allowed', '/');
                }

                next();
            });
        },
    };
}
