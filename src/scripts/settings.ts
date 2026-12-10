import '../main.scss';
import '../styles/pages/_settings.scss';
import { optionTemplate, selectedOptionTemplate } from './template';
import { settingsTheme, settingsPlayer, settingsBoard } from './interfaces';
import { chosenTheme, chosenPlayer, chosenBoard, saveToLocalStorage, loadFromLocalStorage } from '../scripts/variables';

let akkumulator: number = 1;
let booleanTheme: boolean | null = null;
let booleanPlayer: boolean | null = null;
let booleanBoard: boolean | null = null;

initialise();

/**
 * loads all relevant functions
 */
function initialise() {
    loadTemplate();
    selectTheme();
    selectPlayer();
    selectBoard();
    if (localStorage.getItem('chosenTheme') && localStorage.getItem('chosenPlayer') && localStorage.getItem('chosenBoard')) loadOptions();
    else selectGameTheme(settingsTheme[akkumulator - 1].index);
    toGameboard();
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

function loadOptions() {
    loadFromLocalStorage();
    if (chosenBoard) selectBoardSize(chosenBoard);
    if (chosenPlayer) selectPlayerColor(chosenPlayer);
    if (chosenTheme) selectGameTheme(settingsTheme[chosenTheme - 1].index);
}

/**
 * adds event listener for the input
 */
function selectTheme() {
    for (let subindex: number = 1; subindex <= settingsTheme.length; subindex++) {
        const optionRef = document.getElementById('gameThemes' + subindex) as HTMLElement;
        optionRef.addEventListener("click", () => selectGameTheme(settingsTheme[subindex - 1].index));
        optionRef.addEventListener("mouseenter", () => previewGameTheme(settingsTheme[subindex - 1].index));
        optionRef.addEventListener("mouseleave", () => selectGameTheme(settingsTheme[akkumulator - 1].index));
    }
}

function selectPlayer() {
    for (let subindex: number = 1; subindex <= settingsPlayer.length; subindex++) {
        const optionRef = document.getElementById('playerColor' + subindex) as HTMLElement;
        optionRef.addEventListener("click", () => selectPlayerColor(settingsPlayer[subindex - 1].index));
    }
}

function selectBoard() {
    for (let subindex: number = 1; subindex <= settingsBoard.length; subindex++) {
        const optionRef = document.getElementById('boardSize' + subindex) as HTMLElement;
        optionRef.addEventListener("click", () => selectBoardSize(settingsBoard[subindex - 1].index));
    }
}

/**
 * changes the option and reloads the template to add the selecting arrow
 * @param option is the number given to the option
 */
function selectBoardSize(option: number) {
    saveToLocalStorage(3, option);
    booleanBoard = true;
    loadBoardTemplate();
    selectBoard();
    checkSelectedOption('boardSize', option, settingsBoard[option - 1].name);
    changeHtmlBoard(option);
    enableButton();
}

/**
 * changes the text in the footer
 * @param option is used to give the fitting name for the footer
 */
function changeHtmlBoard(option: number) {
    const optionRef = document.getElementById('selectedBoard');
    if (optionRef) optionRef.innerHTML = 'Boards-' + settingsBoard[option - 1].name;
}

/**
 * changes the option and reloads the template to add the selecting arrow
 * @param option is the number given to the option
 */
function selectPlayerColor(option: number) {
    saveToLocalStorage(2, option);
    booleanPlayer = true;
    loadPlayerTemplate();
    selectPlayer();
    checkSelectedOption('playerColor', option, settingsPlayer[option - 1].name);
    changeHtmlPlayer(option);
    enableButton();
}

/**
 * changes the text in the footer
 * @param option is used to give the fitting name for the footer
 */
function changeHtmlPlayer(option: number) {
    const optionRef = document.getElementById('selectedPlayer');
    if (optionRef) optionRef.innerHTML = settingsPlayer[option - 1].name + ` Player`;
}

/**
 * changes the option and reloads the template to add the selecting arrow
 * @param option is the number given to the option
 */
function selectGameTheme(option: number) {
    saveToLocalStorage(1, option);
    booleanTheme = true;
    akkumulator = option;
    loadThemeTemplate();
    selectTheme();
    checkSelectedOption('gameThemes', option, settingsTheme[option - 1].name);
    changeHtmlTheme(option);
    enableButton();
}

/**
 * shows a preview of the theme if the player hovers over the option
 * @param option is used to show the fitting preview
 */
function previewGameTheme(option: number) {
    selectTheme();
    changeHtmlTheme(option);
    checkSelectedOption('gameThemes', option, settingsTheme[option - 1].name);
}

/**
 * changes the text in the footer and the image for the preview
 * @param option is used to give the fitting name and the fitting preview for the footer
 */
function changeHtmlTheme(option: number) {
    const previewRef = document.getElementById('preview') as HTMLImageElement;
    const optionRef = document.getElementById('selectedTheme') as HTMLElement;
    if (optionRef) optionRef.innerHTML = settingsTheme[option - 1].name;
    if (previewRef) previewRef.src = settingsTheme[option - 1].preview;
}

/**
 * adds an arrow to the selected option
 * @param id is the id for the type of setting
 * @param index is the number of the option
 * @param input is the id for the radio button to check
 */
function checkSelectedOption(id: string, index: number, input: string) {
    let optionRef = document.getElementById(id + index.toString()) as HTMLElement;
    optionRef.innerHTML += selectedOptionTemplate();
    let inputRef = document.getElementById(input) as HTMLInputElement;
    inputRef.checked = true;
}

/**
 * enables the button if all options are activated
 */
function enableButton() {
    const buttonRef = document.getElementById('startButton') as HTMLStyleElement;
    if (booleanTheme && booleanPlayer && booleanBoard) buttonRef.disabled = false;
}

/**
 * sends the user to the game
 */
function toGameboard() {
    let playRef = document.getElementById('startButton') as HTMLElement;
    playRef.addEventListener("click", () => { window.location.href = "./gameboard.html"; });
}