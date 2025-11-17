import type { Plugin } from 'vite';

export function allowStartSwFromRootPlugin(pathToSw: string): Plugin {
    const swPath = new URL(pathToSw, import.meta.url).pathname;

    return {
        name: 'vite-plugin-allow-start-sw-from-root',
        apply: 'serve',

        configureServer: (server) => {
            server.middlewares.use((req, res, next) => {
                if (req.url === swPath) {
                    res.setHeader('Service-Worker-Allowed', '/');
                }

                next();
            });
        },
    };
}
