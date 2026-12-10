import '../main.scss';
import '../styles/pages/_gameboard.scss';
import '../styles/abstract/_colors.scss';
import { chosenTheme, chosenPlayer, chosenBoard, loadFromLocalStorage } from '../scripts/variables';
import { styleBoard, Theme, styleTheme } from './interfaces';
import { cardTemplate, playerScoreTemplate, currentPlayerTemplate, exitGameTemplate } from './template';
import { dialogEventListener, changeStyleDialog, openDialog } from './dialog';
import { checkScore } from './gameover';

export let style: Theme;
export let amount: number;
let pictureOne: string | null;
let cardOne: string | null;
let pictureTwo: string | null;
let cardTwo: string | null;
export let scoreBlue: number = 0;
export let scoreOrange: number = 0;
let currentPlayer: number;
let isLocked: boolean = false;

initialise();

/**
 * loads all relevant functions
 */
function initialise() {
    loadFromLocalStorage();
    if (chosenTheme) style = styleTheme[chosenTheme - 1];
    if (chosenBoard) amount = styleBoard[chosenBoard - 1].amount;
    if (chosenPlayer) currentPlayer = chosenPlayer;
    resetPictures();
    initialiseBoard();
    changeThemeBoard();
    dialogEventListener();
}

/**
 * resets the amount of all used cards back to zero
 */
function resetPictures() {
    for (let subindex = 0; subindex < style.pictures.length; subindex++) {
        style.pictures[subindex][1] = 0;
    }
}

/**
 * adds all cards into the board and gives them a style
 */
function initialiseBoard() {
    if (chosenBoard) {
        let boardRef = document.getElementById('board') as HTMLElement;
        let index: number;
        boardRef.innerHTML = '';
        changeSizeOfBoard();
        for (let subindex: number = 1; subindex <= amount; subindex++) {
            index = randomNumber();
            boardRef.innerHTML += cardTemplate(style.cardCover, style.pictures[index][0], subindex, index);
        }
        document.querySelectorAll<HTMLElement>('.card__cover--back').forEach((card) => { card.style.backgroundColor = style.cardBg; });
        changeStyleCard(amount);
    }
}

/**
 * changes the style of the board depending on the difficulty
 */
function changeSizeOfBoard() {
    let boardRef = document.getElementById('board') as HTMLStyleElement;
    if (chosenBoard) {
        boardRef.style.width = styleBoard[chosenBoard - 1].width;
        boardRef.style.height = styleBoard[chosenBoard - 1].height;
        boardRef.style.gap = styleBoard[chosenBoard - 1].gap;
    }
}

/**
 * gives an random number to an akkumulator and checks if this number has been used more than twice
 */
function randomNumber() {
    let index: number = Math.floor(Math.random() * (amount / 2 - 1));
    while (style.pictures[index][1] == 2) {
        index--;
        if (index < 0) index = amount / 2 - 1;
    }
    style.pictures[index][1]++;
    return index;
}

/**
 * changes the style of the board depending on the theme
 */
function changeThemeBoard() {
    if (style == styleTheme[0]) changeThemeCv();
    else if (style == styleTheme[1]) changeThemeGa();
    else if (style == styleTheme[2]) changeThemeDp();
    else changeThemeFo();
}

/**
 * these functions change the look of the whole board and the cards
 */
function changeThemeCv() {
    if (chosenPlayer == 1) changeHeader(style.playerBlue, 'Blue', 'Orange');
    else changeHeader(style.playerOrange, 'Blue', 'Orange');
    changeStyleBoard();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleExitEventListener();
    changeStyleDialog();
}

function changeThemeGa() {
    changeHeader();
    changeStyleBoard();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleExitEventListener();
    changeStyleDialog();
}

function changeThemeDp() {
    changeHeader();
    changeStyleBoard();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleExitEventListener();
    changeStyleDialog();
}

function changeThemeFo() {
    changeHeader();
    changeStyleBoard();
    changeStyleScore(style.scoreFont);
    changeStylePlayer();
    changeStyleExit('exitButton', style.scoreFont, style.buttonBorderColor);
    changeStyleExitEventListener();
    changeStyleDialog(style.scoreFont, '600');
}

/**
 * changes the style of the header
 * @param player is the source for the image in the header
 * @param nameBlue is the name shown in the scoreboard in the header
 * @param nameOrange is the name shown in the scoreboard in the header
 */
function changeHeader(player: string = '/assets/themes/all_themes/player_white.svg', nameBlue: string = '', nameOrange: string = '') {
    let headerRef = document.getElementById('header') as HTMLElement | HTMLStyleElement;
    headerRef.innerHTML = '';
    headerRef.innerHTML += playerScoreTemplate(style.playerBlue, style.playerOrange, nameBlue, nameOrange, scoreBlue, scoreOrange);
    headerRef.innerHTML += currentPlayerTemplate(player);
    headerRef.innerHTML += exitGameTemplate(style.exitImage);
    style.headerColor ? headerRef.style.backgroundColor = style.headerColor : '';
    document.querySelectorAll<HTMLElement>('p').forEach((p) => {
        p.style.fontFamily = style.fontFamily;
        if (!p.classList.contains('player__blue--text') && !p.classList.contains('player__orange--text')) {
            p.style.color = style.textColor;
        }
    });
}

/**
 * changes the style of the background
 */
function changeStyleBoard() {
    let bodyRef = document.querySelector<HTMLElement>('body');
    if (bodyRef) bodyRef.style.backgroundColor = style.bgColor;
}

/**
 * changes the style of the scoreboard in the header
 * @param font is the font for the fitting theme
 * @param id is the id for the score board either in the header or game over screen
 */
export function changeStyleScore(font: string = style.fontFamily, id: string = 'scoreBoard') {
    let scoreRef = document.getElementById(id) as HTMLStyleElement;
    let blueRef = document.getElementById('scoreBlue') as HTMLStyleElement;
    let orangeRef = document.getElementById('scoreOrange') as HTMLStyleElement;
    scoreRef.style.backgroundColor = style.scoreBoardBg;
    scoreRef.style.borderRadius = style.scoreRadius;
    blueRef.style.fontFamily = font;
    orangeRef.style.fontFamily = font;
}

/**
 * changes the style of the current player display
 */
function changeStylePlayer() {
    let playerRef = document.getElementById('currentPlayer') as HTMLStyleElement;
    let textRef = document.getElementById('headerMiddle') as HTMLStyleElement;
    playerRef.style.borderRadius = '3px';
    playerRef.style.padding = '4px 8px';
    if (style != styleTheme[0]) {
        if (chosenPlayer == 1) playerRef.style.backgroundColor = "var(--player-blue-color)";
        else playerRef.style.backgroundColor = "var(--player-orange-color)";
    }
    textRef.style.fontWeight = style.fontWeight;
}

/**
 * changes the style of the exit button
 * @param id is the id for the button to open the dialog or move back to settings in the game over screen
 * @param font is the font family for the text in the button
 * @param color is the color for the text in the button
 */
export function changeStyleExit(id: string = 'exitButton', font: string = style.fontFamily, color: string = style.textColor) {
    let exitRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
    let exitTextRef = document.getElementById(id + 'Text') as HTMLStyleElement;
    if (style.buttonBorderColor) exitRef.style.border = `3px solid ${style.buttonBorderColor}`;
    else exitRef.style.border = 'none';
    exitRef.style.borderRadius = style.scoreRadius;
    exitRef.style.backgroundColor = style.buttonColor;
    style == styleTheme[0] ? exitRef.classList.add('cv') : exitRef.classList.add('other_theme');
    exitTextRef.style.fontFamily = font;
    exitTextRef.style.color = color;
    exitTextRef.style.fontWeight = '700';
}
/**
 * changes the style of the exit button if the user hovers over it
 * @param id is the id for the exit button to give it event listener
 */
function changeStyleExitEventListener(id: string = 'exitButton') {
    let exitRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
    let exitImageRef = document.getElementById('exitImage') as HTMLImageElement;
    exitRef.addEventListener("click", () => { openDialog() });
    if (style == styleTheme[1]) {
        exitRef.addEventListener("mouseenter", () => {
            exitImageRef.src = '/assets/themes/game_theme/exit.svg';
        });
        exitRef.addEventListener("mouseleave", () => {
            exitImageRef.src = '/assets/themes/all_themes/exit.svg';
        });
    }
    changeStyleExitHoverEventListener(id);
}

function changeStyleExitHoverEventListener(id: string = 'exitButton') {
    let exitRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
    let exitImageRef = document.getElementById('exitImage') as HTMLImageElement;
    let exitTextRef = document.getElementById('exitButtonText') as HTMLStyleElement;
    if (style == styleTheme[2] || style == styleTheme[3]) {
        exitRef.addEventListener("mouseenter", () => {
            exitRef.style.backgroundColor = style.backHoverColor;
            exitTextRef.style.color = style.backHoverTextColor || style.backTextColor;
            exitImageRef.src = '/assets/themes/all_themes/exit.svg';
        });
        exitRef.addEventListener("mouseleave", () => {
            exitRef.style.backgroundColor = style.buttonColor;
            exitTextRef.style.color = style.buttonBorderColor || style.textColor;
            exitImageRef.src = style.exitImage;
        });
    }
}

/**
 * changes the style of the cards
 * @param amount is the size of the chosen option
 */
function changeStyleCard(amount: number) {
    for (let subindex = 1; subindex <= amount; subindex++) {
        let cardRef = document.getElementById('cardNr' + subindex.toString()) as HTMLStyleElement;
        let cardImgRef = document.getElementById('cardImage' + subindex.toString()) as HTMLStyleElement;
        cardRef.style.width = style.width;
        cardRef.style.height = style.height;
        cardEventListener('cardNr' + subindex.toString());
        if (style.cardRadius) cardImgRef.style.borderRadius = style.cardRadius;
    }
}

/**
 * adds event listener to each card to show the picture if clicked
 * @param id is the id of the card
 */
function cardEventListener(id: string) {
    const cardRef = document.getElementById(id) as HTMLElement;
    if (cardRef) {
        cardRef.addEventListener("click", event => {
            if (isLocked) return;
            const card = (event.target as HTMLElement).closest(".card") as HTMLButtonElement | null;
            if (!card || card.classList.contains('is_flipped')) return;
            card.classList.add('is_flipped');
            const pictureId = card.querySelector('img[id^="pictureNr"]')?.id;
            if (pictureId) setValueCards(pictureId, id);
        });
    }
}

/**
 * stores the first and second flipped card
 * @param id is the id of the picture for the card
 * @param card is the id of the card
 */
function setValueCards(id: string, card: string) {
    if (pictureOne != null) {
        pictureTwo = id;
        cardTwo = card;
        checkChosenCards(currentPlayer == 1 ? 'scoreBlue' : 'scoreOrange');
    } else {
        pictureOne = id;
        cardOne = card;
    }
}

/**
 * checks if the value of both stored cards is identical
 * @param id is the id of the score for the current player
 */
function checkChosenCards(id: string) {
    if (pictureOne != pictureTwo) {
        isLocked = true;
        changePlayer();
        turnCard();
    } else {
        increaseScore(id);
        resetChosenCards();
    }
}

/**
 * switches the player depending on the theme
 */
function changePlayer() {
    if (style == styleTheme[0]) changePlayerCv();
    else changePlayerGaDpFo();
}

/**
 * changes the player icon
 */
function changePlayerCv() {
    const playerRef = document.getElementById('currentPlayer') as HTMLImageElement;
    if (currentPlayer == 1) {
        playerRef.src = style.playerOrange;
        currentPlayer = 2;
    } else {
        playerRef.src = style.playerBlue;
        currentPlayer = 1;
    }
}

function changePlayerGaDpFo() {
    const playerRef = document.getElementById('currentPlayer') as HTMLImageElement | HTMLStyleElement;
    if (currentPlayer == 1) {
        playerRef.style.backgroundColor = 'var(--player-orange-color)';
        currentPlayer = 2;
    } else {
        playerRef.style.backgroundColor = 'var(--player-blue-color)';
        currentPlayer = 1;
    }
}

/**
 * flipps a card and shows the picture
 */
function turnCard() {
    if (cardOne && cardTwo) {
        const cardRefOne = document.getElementById(cardOne) as HTMLElement;
        const cardRefTwo = document.getElementById(cardTwo) as HTMLElement;
        const cardInnerTwo = cardRefTwo.querySelector<HTMLElement>('.card__inner');
        if (!cardInnerTwo) return;
        cardInnerTwo.addEventListener("transitionend", () => {
            cardInnerTwo.addEventListener("transitionend", () => {
                resetChosenCards();
                isLocked = false;
            }, { once: true });
            cardRefOne.classList.remove('is_flipped');
            cardRefTwo.classList.remove('is_flipped');
        }, { once: true });
    }
}

/**
 * raises the score of the current player
 * @param id is the id of the score for the current player
 */
function increaseScore(id: string) {
    if (currentPlayer == 1) increaseBlue(id);
    else increaseOrange(id);
}

/**
 * raises the score of the blue player
 * @param id is the id of the score for the blue player
 */
function increaseBlue(id: string) {
    if (cardOne && cardTwo) {
        const cardRefOne = document.getElementById(cardOne) as HTMLStyleElement;
        const cardRefTwo = document.getElementById(cardTwo) as HTMLStyleElement;
        const scoreRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
        scoreBlue++;
        scoreRef.innerHTML = `${scoreBlue}`;
        cardRefOne.style.outline = '5px solid var(--player-blue-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefOne.style.borderRadius = '17px' : 'none';
        cardRefTwo.style.outline = '5px solid var(--player-blue-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefTwo.style.borderRadius = '17px' : 'none';
        checkScore();
    }
}

/**
 * raises the score of the orange player
 * @param id is the id of the score for the orange player
 */
function increaseOrange(id: string) {
    if (cardOne && cardTwo) {
        const cardRefOne = document.getElementById(cardOne) as HTMLStyleElement;
        const cardRefTwo = document.getElementById(cardTwo) as HTMLStyleElement;
        const scoreRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
        scoreOrange++;
        scoreRef.innerHTML = `${scoreOrange}`;
        cardRefOne.style.outline = '5px solid var(--player-orange-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefOne.style.borderRadius = '17px' : 'none';
        cardRefTwo.style.outline = '5px solid var(--player-orange-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefTwo.style.borderRadius = '17px' : 'none';
        checkScore();
    }
}

/**
 * nullifies the akkumulator for the selected cards
 */
function resetChosenCards() {
    pictureOne = null;
    cardOne = null;
    pictureTwo = null;
    cardTwo = null;
}