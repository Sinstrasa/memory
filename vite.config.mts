import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        rolldownOptions: {
            input: {
                index: 'index.html',
                settings: 'settings.html',
                gameboard: 'gameboard.html',
            },
        },
    },
});
