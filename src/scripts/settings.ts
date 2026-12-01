import '../main.scss';
import '../styles/pages/_settings.scss';
import { optionTemplate } from './template';
import { selectedOptionTemplate } from './template';
import { settingsTheme } from './interfaces';
import { settingsPlayer } from './interfaces';
import { settingsBoard } from './interfaces';

let chosenTheme: number = 1;
let chosenPlayer: number | null = null;
let chosenBoard: number | null = null;

initialise();

/**
 * loads all relevant functions at the start
 */
function initialise() {
    loadTemplate();
    selectTheme();
    selectPlayer();
    selectBoard();
    checkSelectedOption('gameThemes', chosenTheme, settingsTheme[chosenTheme - 1].name);
}

/**
 * runs functions to load the options dynamically
 */
function loadTemplate() {
    loadThemeTemplate();
    loadPlayerTemplate();
    loadBoardTemplate();
}

/**
 * loads the options for themes, player and board size
 */
function loadThemeTemplate() {
    let optionRef = document.getElementById('optionTheme') as HTMLElement;
    optionRef.innerHTML = '';
    for (let subindex = 0; subindex < settingsTheme.length; subindex++) {
        optionRef.innerHTML += optionTemplate(settingsTheme[subindex].category, settingsTheme[subindex].index, settingsTheme[subindex].name);
    }
}

function loadPlayerTemplate() {
    let optionRef = document.getElementById('optionPlayer') as HTMLElement;
    optionRef.innerHTML = '';
    for (let subindex = 0; subindex < settingsPlayer.length; subindex++) {
        optionRef.innerHTML += optionTemplate(settingsPlayer[subindex].category, settingsPlayer[subindex].index, settingsPlayer[subindex].name)
    }
}

function loadBoardTemplate() {
    let optionRef = document.getElementById('optionBoard') as HTMLElement;
    optionRef.innerHTML = '';
    for (let subindex = 0; subindex < settingsBoard.length; subindex++) {
        optionRef.innerHTML += optionTemplate(settingsBoard[subindex].category, settingsBoard[subindex].index, settingsBoard[subindex].name)
    }
}

/**
 * adds event listener for the input
 */
function selectTheme() {
    for (let subindex: number = 1; subindex <= settingsTheme.length; subindex++) {
        const optionRef = document.getElementById('gameThemes' + subindex) as HTMLElement;
        optionRef.addEventListener("click", () => selectOption('theme', settingsTheme[subindex-1].index));
    }
}

function selectPlayer() {
    for (let subindex: number = 1; subindex <= settingsPlayer.length; subindex++) {
        const optionRef = document.getElementById('playerColor' + subindex) as HTMLElement;
        optionRef.addEventListener("click", () => selectOption('player', settingsPlayer[subindex-1].index));
    }
}

function selectBoard() {
    for (let subindex: number = 1; subindex <= settingsBoard.length; subindex++) {
        const optionRef = document.getElementById('boardSize' + subindex) as HTMLElement;
        optionRef.addEventListener("click", () => selectOption('board', settingsBoard[subindex-1].index));
    }
}

/**
 * checks which input has been activated for which category
 */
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

/**
 * changes the option and reloads the template to add the selecting arrow
 */
function selectBoardSize(option: number) {
    chosenBoard = option;
    loadBoardTemplate();
    selectBoard();
    checkSelectedOption('boardSize', chosenBoard, settingsBoard[option - 1].name);
    changeHtmlBoard(option);
}

/**
 * changes the text in the footer
 */
function changeHtmlBoard(option: number) {
    const optionRef = document.getElementById('selectedBoard');
    if (optionRef) optionRef.innerHTML = 'Boards-' + settingsBoard[option - 1].name;
}

/**
 * changes the option and reloads the template to add the selecting arrow
 */
function selectPlayerColor(option: number) {
    chosenPlayer = option;
    loadPlayerTemplate();
    selectPlayer();
    checkSelectedOption('playerColor', chosenPlayer, settingsPlayer[option - 1].name);
    changeHtmlPlayer(option);
}

/**
 * changes the text in the footer
 */
function changeHtmlPlayer(option: number) {
    const optionRef = document.getElementById('selectedPlayer');
    if (optionRef) optionRef.innerHTML = settingsPlayer[option - 1].name + ` Player`;
}

/**
 * changes the option and reloads the template to add the selecting arrow
 */
function selectGameTheme(option: number) {
    chosenTheme = option;
    loadThemeTemplate();
    selectTheme();
    checkSelectedOption('gameThemes', chosenTheme, settingsTheme[option - 1].name);
    changeHtmlTheme(option);
}

/**
 * changes the text in the footer and the image for the preview
 */
function changeHtmlTheme(option: number) {
    const previewRef = document.getElementById('preview') as HTMLImageElement;
    const optionRef = document.getElementById('selectedTheme') as HTMLElement;
    if (optionRef) optionRef.innerHTML = settingsTheme[option - 1].name;
    if (previewRef) previewRef.src = settingsTheme[option - 1].preview;
}

/**
 * adds an arrow to the selected option
 */
function checkSelectedOption(id: string, index: number, input: string) {
    let optionRef = document.getElementById(id + index.toString()) as HTMLElement;
    optionRef.innerHTML += selectedOptionTemplate();
    let inputRef = document.getElementById(input) as HTMLInputElement;
    inputRef.checked = true;
}