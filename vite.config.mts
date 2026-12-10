import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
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
