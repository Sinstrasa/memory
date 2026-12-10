import '../main.scss';
import '../styles/pages/_settings.scss';
import { optionElementId, optionTemplate, selectedOptionTemplate } from './template';
import { settingsTheme, settingsPlayer, settingsBoard } from './interfaces';
import { chosenTheme, chosenPlayer, chosenBoard, saveToLocalStorage, loadFromLocalStorage } from '../scripts/variables';

let akkumulator: number = 1;
let booleanTheme: boolean | null = null;
let booleanPlayer: boolean | null = null;
let booleanBoard: boolean | null = null;

initialise();

/**
 * loads functions to setup the settings page
 */
function initialise(): void {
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
function loadTemplate(): void {
    loadThemeTemplate();
    loadPlayerTemplate();
    loadBoardTemplate();
}

/**
 * loads the options for themes, player and board size
 */
function loadThemeTemplate(): void {
    let optionRef = document.getElementById('optionTheme') as HTMLElement;
    optionRef.innerHTML = '';
    settingsTheme.forEach((theme) => {
        optionRef.innerHTML += optionTemplate(theme.category, theme.key, theme.name);
    });
}

function loadPlayerTemplate(): void {
    let optionRef = document.getElementById('optionPlayer') as HTMLElement;
    optionRef.innerHTML = '';
    settingsPlayer.forEach((player) => {
        optionRef.innerHTML += optionTemplate(player.category, player.key, player.name);
    });
}

function loadBoardTemplate(): void {
    let optionRef = document.getElementById('optionBoard') as HTMLElement;
    optionRef.innerHTML = '';
    settingsBoard.forEach((board) => {
        optionRef.innerHTML += optionTemplate(board.category, board.key, board.name);
    });
}

/**
 * if the local storage has stored the settings from previous games, they'll be loaded 
 */
function loadOptions(): void {
    loadFromLocalStorage();
    if (chosenBoard) selectBoardSize(chosenBoard);
    if (chosenPlayer) selectPlayerColor(chosenPlayer);
    if (chosenTheme) selectGameTheme(settingsTheme[chosenTheme - 1].index);
}

/**
 * adds event listener to select a theme & to show hover effect
 */
function selectTheme(): void {
    settingsTheme.forEach((theme) => {
        const optionRef = document.getElementById(optionElementId(theme.category, theme.key)) as HTMLElement;
        optionRef.addEventListener("click", () => selectGameTheme(theme.index));
        optionRef.addEventListener("mouseenter", () => previewGameTheme(theme.index));
        optionRef.addEventListener("mouseleave", () => selectGameTheme(settingsTheme[akkumulator - 1].index));
    });
}

/**
 * adds event listener to select a player
 */
function selectPlayer(): void {
    settingsPlayer.forEach((player) => {
        const optionRef = document.getElementById(optionElementId(player.category, player.key)) as HTMLElement;
        optionRef.addEventListener("click", () => selectPlayerColor(player.index));
    });
}

/**
 * adds event listener to select a board size
 */
function selectBoard(): void {
    settingsBoard.forEach((board) => {
        const optionRef = document.getElementById(optionElementId(board.category, board.key)) as HTMLElement;
        optionRef.addEventListener("click", () => selectBoardSize(board.index));
    });
}

/**
 * changes the option and reloads the template to add the selecting arrow
 * @param option is the number given to the option
 */
function selectBoardSize(option: number): void {
    saveToLocalStorage(3, option);
    booleanBoard = true;
    loadBoardTemplate();
    selectBoard();
    checkSelectedOption(settingsBoard[option - 1].category, settingsBoard[option - 1].key);
    changeHtmlBoard(option);
    enableButton();
}

/**
 * changes the text for the board size in the footer
 * @param option is used to give the fitting name for the footer
 */
function changeHtmlBoard(option: number): void {
    const optionRef = document.getElementById('selectedBoard');
    if (optionRef) optionRef.innerHTML = 'Boards-' + settingsBoard[option - 1].name;
}

/**
 * changes the option and reloads the template to add the selecting arrow
 * @param option is the number given to the option
 */
function selectPlayerColor(option: number): void {
    saveToLocalStorage(2, option);
    booleanPlayer = true;
    loadPlayerTemplate();
    selectPlayer();
    checkSelectedOption(settingsPlayer[option - 1].category, settingsPlayer[option - 1].key);
    changeHtmlPlayer(option);
    enableButton();
}

/**
 * changes the text of the player in the footer
 * @param option is used to give the fitting name for the footer
 */
function changeHtmlPlayer(option: number): void {
    const optionRef = document.getElementById('selectedPlayer');
    if (optionRef) optionRef.innerHTML = settingsPlayer[option - 1].name + ` Player`;
}

/**
 * changes the option and reloads the template to add the selecting arrow
 * @param option is the number given to the option
 */
function selectGameTheme(option: number): void {
    saveToLocalStorage(1, option);
    booleanTheme = true;
    akkumulator = option;
    loadThemeTemplate();
    selectTheme();
    checkSelectedOption(settingsTheme[option - 1].category, settingsTheme[option - 1].key);
    changeHtmlTheme(option);
    enableButton();
}

/**
 * shows a preview of the theme if the player hovers over the option
 * @param option is used to show the fitting preview
 */
function previewGameTheme(option: number): void {
    changeHtmlTheme(option);
    checkSelectedOption(settingsTheme[option - 1].category, settingsTheme[option - 1].key);
}

/**
 * changes the text for the theme in the footer and the image for the preview
 * @param option is used to give the fitting name and the fitting preview for the footer
 */
function changeHtmlTheme(option: number): void {
    const previewRef = document.getElementById('preview') as HTMLImageElement;
    const optionRef = document.getElementById('selectedTheme') as HTMLElement;
    if (optionRef) optionRef.innerHTML = settingsTheme[option - 1].name;
    if (previewRef) previewRef.src = settingsTheme[option - 1].preview;
}

/**
 * adds an arrow to the selected option
 * @param category identifies the group of options
 * @param key identifies the selected option
 */
function checkSelectedOption(category: string, key: string): void {
    let optionRef = document.getElementById(optionElementId(category, key)) as HTMLElement;
    optionRef.parentElement?.querySelectorAll('li > img').forEach((image) => image.remove());
    optionRef.insertAdjacentHTML('beforeend', selectedOptionTemplate());
    let inputRef = optionRef.querySelector('input') as HTMLInputElement;
    inputRef.checked = true;
}

/**
 * enables the button if all options are activated
 */
function enableButton(): void {
    const buttonRef = document.getElementById('startButton') as HTMLStyleElement;
    if (booleanTheme && booleanPlayer && booleanBoard) buttonRef.disabled = false;
}

/**
 * adds the event listener to send the player to the board
 */
function toGameboard(): void {
    let playRef = document.getElementById('startButton') as HTMLElement;
    playRef.addEventListener("click", () => { window.location.href = "./gameboard.html"; });
}