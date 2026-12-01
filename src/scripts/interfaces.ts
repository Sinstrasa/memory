export interface Option {
    category: string;
    name: string;
    index: number;
    preview?: string;
}

export let settingsTheme = [
    {
        category: 'gameThemes',
        name: 'Code vibe theme',
        index: 1,
        preview: '/public/assets/themes/code_vibe_theme/code_vibe_preview.png'
    },
    {
        category: 'gameThemes',
        name: 'Gaming theme',
        index: 2,
        preview: '/public/assets/themes/game_theme/gaming_preview.png'
    },
    {
        category: 'gameThemes',
        name: 'DA Projects theme',
        index: 3,
        preview: '/public/assets/themes/da_project_theme/da_project_preview.png'
    },
    {
        category: 'gameThemes',
        name: 'Foods theme',
        index: 4,
        preview: '/public/assets/themes/food_theme/food_preview.png'
    },
];

export let settingsPlayer = [
    {
        category: 'playerColor',
        name: 'Blue',
        index: 1,
    },
    {
        category: 'playerColor',
        name: 'Orange',
        index: 2,
    },
];

export let settingsBoard = [
    {
        category: 'boardSize',
        name: '16 cards',
        index: 1,
    },
    {
        category: 'boardSize',
        name: '24 cards',
        index: 2,
    },
    {
        category: 'boardSize',
        name: '36 cards',
        index: 3,
    },
]