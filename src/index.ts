import type { Plugin } from 'vite';

export function allowStartSwFromRootPlugin(pathToSw: string): Plugin {
    let base = '/';

    return {
        name: 'vite-plugin-allow-start-sw-from-root',

        configResolved(config) {
            // например: '/', '/app/', '/foo/bar/'
            base = config.base || '/';
            // убираем лишний хвостовой слэш, кроме корня
            if (base !== '/' && base.endsWith('/')) base = base.slice(0, -1);
        },

        configureServer(server) {
            const swPath = pathToSw.startsWith('/')
                ? pathToSw
                : `${base}/${pathToSw}`.replace(/\/+/g, '/');

            server.middlewares.use((req, res, next) => {
                const pathname = req.url?.split('?')[0] ?? '';
                if (pathname === swPath) {
                    // вместо жёсткого '/'
                    res.setHeader('Service-Worker-Allowed', base);
                }
                next();
            });
        },
    };
}
