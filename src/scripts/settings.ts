import '../main.scss';
import '../styles/pages/_settings.scss';
import { optionTemplate } from './template';
import { selectedOptionTemplate } from './template';

let chosenTheme: number = 1;
let chosenPlayer: number | null = null;
let chosenBoard: number | null = null;

initialise();

function initialise() {
    loadTemplate();
    selectTheme();
    selectPlayer();
    selectBoard();
    checkSelectedOption('gameThemes', 1);
}

function loadTemplate() {
    loadThemeTemplate();
    loadPlayerTemplate();
    loadBoardTemplate();
}

function loadThemeTemplate() {
    let optionRef = document.getElementById('optionTheme') as HTMLElement;
    optionRef.innerHTML = '';
    optionRef.innerHTML += optionTemplate('gameThemes', 1, 'Code vibe theme');
    optionRef.innerHTML += optionTemplate('gameThemes', 2, 'Gaming theme');
    optionRef.innerHTML += optionTemplate('gameThemes', 3, 'DA Projects theme');
    optionRef.innerHTML += optionTemplate('gameThemes', 4, 'Foods theme');
}

function loadPlayerTemplate() {
    let optionRef = document.getElementById('optionPlayer') as HTMLElement;
    optionRef.innerHTML = '';
    optionRef.innerHTML += optionTemplate('playerColor', 1, 'Blue');
    optionRef.innerHTML += optionTemplate('playerColor', 2, 'Orange');
}

function loadBoardTemplate() {
    let optionRef = document.getElementById('optionBoard') as HTMLElement;
    optionRef.innerHTML = '';
    optionRef.innerHTML += optionTemplate('boardSize', 1, '16 cards');
    optionRef.innerHTML += optionTemplate('boardSize', 2, '24 cards');
    optionRef.innerHTML += optionTemplate('boardSize', 3, '36 cards');
}

function selectTheme() {
    for (let index: number = 1; index <= 4; index++) {
        const optionRef = document.getElementById('gameThemes' + index) as HTMLElement;
        optionRef.addEventListener("click", () => selectOption('theme', index));
    }
}

function selectPlayer() {
    for (let index: number = 1; index <= 2; index++) {
        const optionRef = document.getElementById('playerColor' + index) as HTMLElement;
        optionRef.addEventListener("click", () => selectOption('player', index));
    }
}

function selectBoard() {
    for (let index: number = 1; index <= 3; index++) {
        const optionRef = document.getElementById('boardSize' + index) as HTMLElement;
        optionRef.addEventListener("click", () => selectOption('board', index));
    }
}

function selectOption(category: string, option: number) {
    switch (category) {
        case 'board':
            selectBoardSize(option);
            break;
        case 'player':
            selectPlayerColor(option);
            break;
        default:
            selectGameTheme(option);
            break;
    }
}

function selectBoardSize(option: number) {
    chosenBoard = option;
    loadBoardTemplate();
    selectBoard();
    setArrowToOption('boardSize', chosenBoard);
    changeHtmlBoard(option);
}

function changeHtmlBoard(option: number) {
    const optionRef = document.getElementById('selectedBoard');
    switch (option) {
        case 3:
            if (optionRef) optionRef.innerHTML = `Boards-36 Cards`;
            break;
        case 2:
            if (optionRef) optionRef.innerHTML = `Boards-24 Cards`;
            break;
        default:
            if (optionRef) optionRef.innerHTML = `Boards-16 Cards`;
            break;
    }
}

function selectPlayerColor(option: number) {
    chosenPlayer = option;
    loadPlayerTemplate();
    selectPlayer();
    setArrowToOption('playerColor', chosenPlayer);
    changeHtmlPlayer(option);
}

function changeHtmlPlayer(option: number) {
    const optionRef = document.getElementById('selectedPlayer');
    switch (option) {
        case 2:
            if (optionRef) optionRef.innerHTML = `Orange Player`;
            break;
        default:
            if (optionRef) optionRef.innerHTML = `Blue Player`;
            break;
    }
}

function selectGameTheme(option: number) {
    chosenTheme = option;
    loadThemeTemplate();
    selectTheme();
    setArrowToOption('gameThemes', chosenTheme);
    changeHtmlTheme(option);
}

function changeHtmlTheme(option: number) {
    const previewRef = document.getElementById('preview') as HTMLImageElement;
    const optionRef = document.getElementById('selectedTheme') as HTMLElement;
    switch (option) {
        case 4:
            if (optionRef) optionRef.innerHTML = `Foods Theme`;
            if (previewRef) previewRef.src = '/public/assets/themes/food_theme/food_preview.png';
            break;
        case 3:
            if (optionRef) optionRef.innerHTML = `DA Projects Theme`;
            if (previewRef) previewRef.src = '/public/assets/themes/da_project_theme/da_project_preview.png';
            break;
        case 2:
            if (optionRef) optionRef.innerHTML = `Gaming Theme`;
            if (previewRef) previewRef.src = '/public/assets/themes/game_theme/gaming_preview.png';
            break;
        default:
            if (optionRef) optionRef.innerHTML = `Code Vibes Theme`;
            if (previewRef) previewRef.src = '/public/assets/themes/code_vibe_theme/code_vibe_preview.png';
            break;
    }
}

function setArrowToOption(id: string, index: number) {
    checkSelectedOption(id, index);
}

function checkSelectedOption(id: string, index: number) {
    let optionRef = document.getElementById(id + index.toString()) as HTMLElement;
    optionRef.innerHTML += selectedOptionTemplate();
}