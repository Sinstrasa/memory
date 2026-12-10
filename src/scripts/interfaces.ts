import '../styles/abstract/_colors.scss';

/**
 * Option stores the type, stable key, name and index of a setting option
 */
interface Option {
    category: string;
    key: string;
    name: string;
    index: number;
}

/**
 * Preview stores the image of the style for the themes
 */
interface Preview {
    preview: string;
}

/**
 * SetTheme combines Option & Preview in one for the theme options
 */
interface SetTheme extends Option, Preview {}

/**
 * settingTheme is an array of SetTheme objects and sets values for the selectable options
 */
export let settingsTheme: SetTheme[] = [
    {
        category: 'gameThemes',
        key: 'code-vibe',
        name: 'Code vibe theme',
        index: 1,
        preview: './assets/themes/code_vibe_theme/code_vibe_preview.png'
    },
    {
        category: 'gameThemes',
        key: 'gaming',
        name: 'Gaming theme',
        index: 2,
        preview: './assets/themes/game_theme/gaming_preview.png'
    },
    {
        category: 'gameThemes',
        key: 'da-projects',
        name: 'DA Projects theme',
        index: 3,
        preview: './assets/themes/da_project_theme/da_project_preview.png'
    },
    {
        category: 'gameThemes',
        key: 'foods',
        name: 'Foods theme',
        index: 4,
        preview: './assets/themes/food_theme/food_preview.png'
    },
];

/**
 * settingsPlayer is an array of Option objects and sets values for the selectable options
 */
export let settingsPlayer: Option[] = [
    {
        category: 'playerColor',
        key: 'blue',
        name: 'Blue',
        index: 1,
    },
    {
        category: 'playerColor',
        key: 'orange',
        name: 'Orange',
        index: 2,
    },
];

/**
 * settingsBoard is an array of Option objects and sets values for tht selectable options
 */
export let settingsBoard: Option[] = [
    {
        category: 'boardSize',
        key: 'sixteen-cards',
        name: '16 cards',
        index: 1,
    },
    {
        category: 'boardSize',
        key: 'twenty-four-cards',
        name: '24 cards',
        index: 2,
    },
    {
        category: 'boardSize',
        key: 'thirty-six-cards',
        name: '36 cards',
        index: 3,
    },
];

/**
 * Board stores the settings for styling the board
 */
interface Board {
    width: string;
    height: string;
    gap: string;
    amount: number;
}

/**
 * styleBoard is an array of Board objects and sets values to apply the style of the board
 */
export let styleBoard: Board[] = [
    {
        width: '540px',
        height: '540px',
        gap: '16px',
        amount: 16,
    },
    {
        width: '765px',
        height: '540px',
        gap: '6px',
        amount: 24,
    },
    {
        width: '765px',
        height: '765px',
        gap: '6px',
        amount: 36,
    }
]

/**
 * Cards stores informations about the style and faces for the cards
 */
export interface Cards {
    cardCover: string;
    cardBg: string;
    cardRadius?: string;
    pictures: [string, number][];
    width: string;
    height: string;
}

/**
 * Dialog stores informations about the style of the dialog and its buttons
 */
export interface Dialog {
    dialogRadius: string;
    dialogText: string;
    buttonsPadding: string;
    buttonsSize: string;
    buttonBorder: string;
    backText: string;
    backTextColor: string;
    backColor: string;
    backHoverTextColor?: string;
    backHoverColor: string;
    exitText: string;
    exitTextColor: string;
    exitColor: string;
    exitHoverTextColor?: string;
    exitHoverColor: string;
}

/**
 * Theme is a combination of Cards & Dialog & stores informations about the general style of the board
 */
export interface Theme extends Cards, Dialog {
    playerBlue: string;
    playerOrange: string;
    bgColor: string;
    textColor: string;
    fontFamily: string;
    headerColor?: string;
    fontWeight: string;
    scoreFont?: string;
    scoreRadius: string;
    scoreBoardBg: string;
    buttonColor: string;
    buttonBorderColor?: string;
    exitImage: string;
    winnerBlue: string;
    winnerOrange: string;
    winnerDraw: string;
    winnerBg: string;
    winnerText?: string;
    winnerTitle: string;
}

/**
 * styleTheme is an array of Theme objects and sets values to apply style, depending on the selected theme
 */
export let styleTheme: Theme[] = [
    {
        width: '120px',
        height: '120px',
        playerBlue: './assets/themes/code_vibe_theme/arrow_blue.svg',
        playerOrange: './assets/themes/code_vibe_theme/arrow_orange.svg',
        bgColor: 'var(--home-color-bg)',
        textColor: 'var(--home-color-text)',
        fontFamily: 'Red Rose',
        fontWeight: '400',
        scoreRadius: '0px',
        scoreBoardBg: 'var(--cv-color-button-bg)',
        buttonColor: 'var(--cv-color-button-bg)',
        buttonBorderColor: 'var(--cv-color-border)',
        exitImage: './assets/themes/all_themes/exit.svg',
        winnerBlue: './assets/themes/all_themes/player_blue.svg',
        winnerOrange: './assets/themes/all_themes/player_orange.svg',
        winnerDraw: './assets/themes/code_vibe_theme/draw.svg',
        winnerBg: 'var(--home-color-bg)',
        winnerTitle: 'var(--cv-color-border)',
        cardCover: './assets/themes/code_vibe_theme/card_cover.png',
        cardBg: 'var(--cv-color-card-bg)',
        pictures: [
            ['./assets/themes/code_vibe_theme/card_pic_1.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_2.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_3.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_4.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_5.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_6.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_7.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_8.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_9.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_10.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_11.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_12.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_13.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_14.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_15.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_16.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_17.svg', 0],
            ['./assets/themes/code_vibe_theme/card_pic_18.svg', 0],
        ],
        dialogRadius: '0',
        dialogText: 'var(--home-color-bg)',
        buttonsPadding: '16px 24px',
        buttonsSize: '20px',
        buttonBorder: '5px solid var(--cv-color-border-dark)',
        backText: 'Back to game',
        backTextColor: 'var(--home-color-text)',
        backColor: 'var(--cv-color-button)',
        backHoverColor: 'var(--cv-color-button-hover)',
        exitText: 'Exit game',
        exitTextColor: 'var(--cv-color-border)',
        exitColor: 'var(--cv-color-button-bg)',
        exitHoverTextColor: 'var(--home-color-text)',
        exitHoverColor: 'var(--cv-color-button-hover)',
    },
    {
        width: '105px',
        height: '120px',
        playerBlue: './assets/themes/all_themes/player_blue.svg',
        playerOrange: './assets/themes/all_themes/player_orange.svg',
        bgColor: 'var(--ga-color-bg)',
        textColor: 'var(--home-color-text)',
        fontFamily: 'Orbitron',
        fontWeight: '700',
        scoreRadius: '10px',
        scoreBoardBg: 'var(--home-color-text)',
        headerColor: 'var(--ga-color-header)',
        buttonColor: 'var(--ga-color-button)',
        buttonBorderColor: 'var(--ga-color-border)',
        exitImage: './assets/themes/all_themes/exit.svg',
        winnerBlue: './assets/themes/game_theme/winner.png',
        winnerOrange: './assets/themes/game_theme/winner.png',
        winnerDraw: './assets/themes/game_theme/draw.svg',
        winnerBg: 'var(--ga-color-bg)',
        winnerTitle: 'var(--ga-color-button-back)',
        cardCover: './assets/themes/game_theme/card_cover.png',
        cardBg: 'var(--ga-color-card-bg)',
        cardRadius: '12px',
        pictures: [
            ['./assets/themes/game_theme/card_pic_1.svg', 0],
            ['./assets/themes/game_theme/card_pic_2.svg', 0],
            ['./assets/themes/game_theme/card_pic_3.svg', 0],
            ['./assets/themes/game_theme/card_pic_4.svg', 0],
            ['./assets/themes/game_theme/card_pic_5.svg', 0],
            ['./assets/themes/game_theme/card_pic_6.svg', 0],
            ['./assets/themes/game_theme/card_pic_7.svg', 0],
            ['./assets/themes/game_theme/card_pic_8.svg', 0],
            ['./assets/themes/game_theme/card_pic_9.svg', 0],
            ['./assets/themes/game_theme/card_pic_10.svg', 0],
            ['./assets/themes/game_theme/card_pic_11.svg', 0],
            ['./assets/themes/game_theme/card_pic_12.svg', 0],
            ['./assets/themes/game_theme/card_pic_13.svg', 0],
            ['./assets/themes/game_theme/card_pic_14.svg', 0],
            ['./assets/themes/game_theme/card_pic_15.svg', 0],
            ['./assets/themes/game_theme/card_pic_16.svg', 0],
            ['./assets/themes/game_theme/card_pic_17.svg', 0],
            ['./assets/themes/game_theme/card_pic_18.svg', 0],
        ],
        dialogRadius: '20',
        dialogText: 'var(--ga-color-bg)',
        buttonsPadding: '12px 20px',
        buttonsSize: '16px',
        buttonBorder: '5px solid var(--ga-color-border)',
        backText: 'No, back to game',
        backTextColor: 'var(--home-color-text)',
        backColor: 'var(--ga-color-button-back)',
        backHoverTextColor: 'var(--ga-color-button-back)',
        backHoverColor: 'var(--home-color-text)',
        exitText: 'Yes, quit game',
        exitTextColor: 'var(--ga-color-button-back)',
        exitColor: 'var(--ga-color-button)',
        exitHoverTextColor: 'var(--home-color-text)',
        exitHoverColor: 'var(--ga-color-button-back)',
    },
    {
        width: '120px',
        height: '100px',
        playerBlue: './assets/themes/all_themes/player_blue.svg',
        playerOrange: './assets/themes/all_themes/player_orange.svg',
        bgColor: 'var(--dp-color-bg)',
        textColor: 'var(--dp-color-text)',
        fontFamily: 'Figtree',
        fontWeight: '700',
        scoreRadius: '10px',
        scoreBoardBg: 'var(--home-color-text)',
        headerColor: 'var(--dp-color-header)',
        buttonColor: 'var(--dp-color-bg)',
        exitImage: './assets/themes/da_project_theme/exit.svg',
        winnerBlue: './assets/themes/da_project_theme/winner_blue.svg',
        winnerOrange: './assets/themes/da_project_theme/winner_orange.svg',
        winnerDraw: './assets/themes/da_project_theme/draw.svg',
        winnerBg: 'var(--dp-color-text)',
        winnerText: 'var(--home-color-text)',
        winnerTitle: 'var(--dp-color-button-exit-dark)',
        cardCover: './assets/themes/da_project_theme/card_cover.png',
        cardBg: 'var(--dp-color-card-bg)',
        cardRadius: '13px',
        pictures: [
            ['./assets/themes/da_project_theme/card_pic_1.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_2.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_3.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_4.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_5.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_6.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_7.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_8.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_9.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_10.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_11.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_12.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_13.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_14.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_15.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_16.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_17.svg', 0],
            ['./assets/themes/da_project_theme/card_pic_18.svg', 0],
        ],
        dialogRadius: '20',
        dialogText: 'var(--ga-color-bg)',
        buttonsPadding: '12px 20px',
        buttonsSize: '16px',
        buttonBorder: 'none',
        backText: 'Back to game',
        backTextColor: 'var(--dp-color-text)',
        backColor: 'var(--dp-color-bg)',
        backHoverTextColor: 'var(--home-color-text)',
        backHoverColor: 'var(--dp-color-text)',
        exitText: 'Exit game',
        exitTextColor: 'var(--home-color-text)',
        exitColor: 'var(--dp-color-button-exit)',
        exitHoverColor: 'var(--dp-color-button-exit-dark)',
    },
    {
        width: '122px',
        height: '122px',
        playerBlue: './assets/themes/all_themes/player_blue.svg',
        playerOrange: './assets/themes/all_themes/player_orange.svg',
        bgColor: 'var(--home-color-text)',
        textColor: 'var(--fo-color-text)',
        fontFamily: 'Klee One',
        scoreFont: 'Delius Unicase',
        fontWeight: '600',
        scoreRadius: '10px',
        scoreBoardBg: 'var(--home-color-text)',
        headerColor: 'var(--fo-color-header)',
        buttonColor: 'var(--home-color-text)',
        buttonBorderColor: 'var(--fo-color-border)',
        exitImage: './assets/themes/food_theme/exit.svg',
        winnerBlue: './assets/themes/all_themes/player_blue.svg',
        winnerOrange: './assets/themes/all_themes/player_orange.svg',
        winnerDraw: './assets/themes/food_theme/draw.svg',
        winnerBg: 'var(--home-color-text)',
        winnerText: 'var(--fo-color-text)',
        winnerTitle: 'var(--fo-color-border)',
        cardCover: './assets/themes/food_theme/card_cover.png',
        cardBg: 'var(--fo-color-card-bg)',
        pictures: [
            ['./assets/themes/food_theme/card_pic_1.svg', 0],
            ['./assets/themes/food_theme/card_pic_2.svg', 0],
            ['./assets/themes/food_theme/card_pic_3.svg', 0],
            ['./assets/themes/food_theme/card_pic_4.svg', 0],
            ['./assets/themes/food_theme/card_pic_5.svg', 0],
            ['./assets/themes/food_theme/card_pic_6.svg', 0],
            ['./assets/themes/food_theme/card_pic_7.svg', 0],
            ['./assets/themes/food_theme/card_pic_8.svg', 0],
            ['./assets/themes/food_theme/card_pic_9.svg', 0],
            ['./assets/themes/food_theme/card_pic_10.svg', 0],
            ['./assets/themes/food_theme/card_pic_11.svg', 0],
            ['./assets/themes/food_theme/card_pic_12.svg', 0],
            ['./assets/themes/food_theme/card_pic_13.svg', 0],
            ['./assets/themes/food_theme/card_pic_14.svg', 0],
            ['./assets/themes/food_theme/card_pic_15.svg', 0],
            ['./assets/themes/food_theme/card_pic_16.svg', 0],
            ['./assets/themes/food_theme/card_pic_17.svg', 0],
            ['./assets/themes/food_theme/card_pic_18.svg', 0],
        ],
        dialogRadius: '20',
        dialogText: 'var(--fo-color-text)',
        buttonsPadding: '12px 20px',
        buttonsSize: '16px',
        buttonBorder: '5px solid var(--fo-color-border)',
        backText: 'No, back to game',
        backTextColor: 'var(--home-color-text)',
        backColor: 'var(--fo-color-button)',
        backHoverColor: 'var(--fo-color-border)',
        exitText: 'Exit game',
        exitTextColor: 'var(--fo-color-border)',
        exitColor: 'var(--home-color-text)',
        exitHoverTextColor: 'var(--home-color-text)',
        exitHoverColor: 'var(--fo-color-border)',
    },
];