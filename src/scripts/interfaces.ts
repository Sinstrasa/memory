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
];

export interface Cards {
    cardCover: string;
    cardBg: string;
    pictures: string[];
}

export interface Theme extends Cards {
    playerBlue: string;
    playerOrange: string;
    bgColor: string;
    textColor: string;
    fontFamily: string;
    headerColor?: string;
    buttonColor: string;
    buttonBorderColor?: string;
    exitImage: string;
}

export let cvTheme: Theme = {
    playerBlue: '/assets/themes/code_vibe_theme/arrow_blue.svg',
    playerOrange: '/assets/themes/code_vibe_theme/arrow_orange.svg',
    bgColor: '$home-color-bg',
    textColor: '$home-color-text',
    fontFamily: 'Red Rose',
    buttonColor: '$cv-color-button-bg',
    buttonBorderColor: '$cv-color-border',
    exitImage: '/assets/themes/all_themes/exit.svg',
    cardCover: '/assets/themes/code_vibe_theme/card_cover.png',
    cardBg: '$cv-color-card-bg',
    pictures: [
        '/assets/themes/code_vibe_theme/card_pic_1.svg',
        '/assets/themes/code_vibe_theme/card_pic_2.svg',
        '/assets/themes/code_vibe_theme/card_pic_3.svg',
        '/assets/themes/code_vibe_theme/card_pic_4.svg',
        '/assets/themes/code_vibe_theme/card_pic_5.svg',
        '/assets/themes/code_vibe_theme/card_pic_6.svg',
        '/assets/themes/code_vibe_theme/card_pic_7.svg',
        '/assets/themes/code_vibe_theme/card_pic_8.svg',
        '/assets/themes/code_vibe_theme/card_pic_9.svg',
        '/assets/themes/code_vibe_theme/card_pic_10.svg',
        '/assets/themes/code_vibe_theme/card_pic_11.svg',
        '/assets/themes/code_vibe_theme/card_pic_12.svg',
        '/assets/themes/code_vibe_theme/card_pic_13.svg',
        '/assets/themes/code_vibe_theme/card_pic_14.svg',
        '/assets/themes/code_vibe_theme/card_pic_15.svg',
        '/assets/themes/code_vibe_theme/card_pic_16.svg',
        '/assets/themes/code_vibe_theme/card_pic_17.svg',
        '/assets/themes/code_vibe_theme/card_pic_18.svg',
    ],
};

export let gaTheme: Theme = {
    playerBlue: '/assets/themes/all_themes/player_blue.svg',
    playerOrange: '/assets/themes/all_themes/player_orange.svg',
    bgColor: '$ga-color-bg',
    textColor: '$home-color-text',
    fontFamily: 'Orbitron',
    headerColor: '$ga-color-header',
    buttonColor: '$ga-color-button',
    buttonBorderColor: '$ga-color-border',
    exitImage: '/assets/themes/all_themes/exit.svg',
    cardCover: '/assets/themes/game_theme/card_cover.png',
    cardBg: '$ga-color-card-bg',
    pictures: [
        '/assets/themes/game_theme/card_pic_1.svg',
        '/assets/themes/game_theme/card_pic_2.svg',
        '/assets/themes/game_theme/card_pic_3.svg',
        '/assets/themes/game_theme/card_pic_4.svg',
        '/assets/themes/game_theme/card_pic_5.svg',
        '/assets/themes/game_theme/card_pic_6.svg',
        '/assets/themes/game_theme/card_pic_7.svg',
        '/assets/themes/game_theme/card_pic_8.svg',
        '/assets/themes/game_theme/card_pic_9.svg',
        '/assets/themes/game_theme/card_pic_10.svg',
        '/assets/themes/game_theme/card_pic_11.svg',
        '/assets/themes/game_theme/card_pic_12.svg',
        '/assets/themes/game_theme/card_pic_13.svg',
        '/assets/themes/game_theme/card_pic_14.svg',
        '/assets/themes/game_theme/card_pic_15.svg',
        '/assets/themes/game_theme/card_pic_16.svg',
        '/assets/themes/game_theme/card_pic_17.svg',
        '/assets/themes/game_theme/card_pic_18.svg',
    ],
};

export let dpTheme: Theme = {
    playerBlue: '/assets/themes/all_themes/player_blue.svg',
    playerOrange: '/assets/themes/all_themes/player_orange.svg',
    bgColor: '$dp-color-bg',
    textColor: '$dp-color-text',
    fontFamily: 'Figtree',
    headerColor: '$dp-color-header',
    buttonColor: '$dp-color-bg',
    exitImage: '/assets/themes/da_project_theme/exit.svg',
    cardCover: '/assets/themes/da_project_theme/card_cover.png',
    cardBg: '$dp-color-card-bg',
    pictures: [
        '/assets/themes/da_project_theme/card_pic_1.svg',
        '/assets/themes/da_project_theme/card_pic_2.svg',
        '/assets/themes/da_project_theme/card_pic_3.svg',
        '/assets/themes/da_project_theme/card_pic_4.svg',
        '/assets/themes/da_project_theme/card_pic_5.svg',
        '/assets/themes/da_project_theme/card_pic_6.svg',
        '/assets/themes/da_project_theme/card_pic_7.svg',
        '/assets/themes/da_project_theme/card_pic_8.svg',
        '/assets/themes/da_project_theme/card_pic_9.svg',
        '/assets/themes/da_project_theme/card_pic_10.svg',
        '/assets/themes/da_project_theme/card_pic_11.svg',
        '/assets/themes/da_project_theme/card_pic_12.svg',
        '/assets/themes/da_project_theme/card_pic_13.svg',
        '/assets/themes/da_project_theme/card_pic_14.svg',
        '/assets/themes/da_project_theme/card_pic_15.svg',
        '/assets/themes/da_project_theme/card_pic_16.svg',
        '/assets/themes/da_project_theme/card_pic_17.svg',
        '/assets/themes/da_project_theme/card_pic_18.svg',
    ],
};

export let foTheme: Theme = {
    playerBlue: '/assets/themes/all_themes/player_blue.svg',
    playerOrange: '/assets/themes/all_themes/player_orange.svg',
    bgColor: '$fo-color-gb',
    textColor: '$fo-color-text',
    fontFamily: 'Klee One',
    headerColor: '$fo-color-header',
    buttonColor: '$fo-color-button',
    buttonBorderColor: '$fo-color-border',
    exitImage: '/assets/themes/food_theme/exit.svg',
    cardCover: '/assets/themes/food_theme/card_cover.png',
    cardBg: '$fo-color-card-bg',
    pictures: [
        '/assets/themes/food_theme/card_pic_1.svg',
        '/assets/themes/food_theme/card_pic_2.svg',
        '/assets/themes/food_theme/card_pic_3.svg',
        '/assets/themes/food_theme/card_pic_4.svg',
        '/assets/themes/food_theme/card_pic_5.svg',
        '/assets/themes/food_theme/card_pic_6.svg',
        '/assets/themes/food_theme/card_pic_7.svg',
        '/assets/themes/food_theme/card_pic_8.svg',
        '/assets/themes/food_theme/card_pic_9.svg',
        '/assets/themes/food_theme/card_pic_10.svg',
        '/assets/themes/food_theme/card_pic_11.svg',
        '/assets/themes/food_theme/card_pic_12.svg',
        '/assets/themes/food_theme/card_pic_13.svg',
        '/assets/themes/food_theme/card_pic_14.svg',
        '/assets/themes/food_theme/card_pic_15.svg',
        '/assets/themes/food_theme/card_pic_16.svg',
        '/assets/themes/food_theme/card_pic_17.svg',
        '/assets/themes/food_theme/card_pic_18.svg',
    ],
};