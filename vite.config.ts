import { URL, fileURLToPath } from 'node:url';

import { fmt, lint, pack } from '@noeldemartin/vite-plus-config';
import { defineConfig } from 'vite-plus';

export default defineConfig({
    pack: {
        ...pack,
        entry: {
            index: 'src/index.ts',
            'setup-vitest': 'src/setup-vitest.ts',
        },
    },
    resolve: {
        alias: {
            '@noeldemartin/testing': fileURLToPath(new URL('./src/', import.meta.url)),
        },
    },
    test: {
        setupFiles: ['./src/setup-vitest.ts'],
    },
    fmt,
    lint: { extends: [lint] },
});
