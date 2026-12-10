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
let cardOne: HTMLButtonElement | null;
let pictureTwo: string | null;
let cardTwo: HTMLButtonElement | null;
export let scoreBlue: number = 0;
export let scoreOrange: number = 0;
let currentPlayer: number;
let isLocked: boolean = false;

initialise();

/**
 * loads the board fitting to theme, player & board size
 */
function initialise(): void {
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
function resetPictures(): void {
    for (let subindex = 0; subindex < style.pictures.length; subindex++) {
        style.pictures[subindex][1] = 0;
    }
}

/**
 * adds all cards into the board and gives them a style
 */
function initialiseBoard(): void{
    if (chosenBoard) {
        let boardRef = document.getElementById('board') as HTMLElement;
        let index: number;
        boardRef.innerHTML = '';
        changeSizeOfBoard();
        for (let subindex: number = 1; subindex <= amount; subindex++) {
            index = randomNumber();
            boardRef.innerHTML += cardTemplate(style.cardCover, style.pictures[index][0], index);
        }
        document.querySelectorAll<HTMLElement>('.card__cover--back').forEach((card) => { card.style.backgroundColor = style.cardBg; });
        changeStyleCard();
    }
}

/**
 * changes the style of the board depending on the selected option
*/
function changeSizeOfBoard(): void {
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
function randomNumber(): number {
    let index: number = Math.floor(Math.random() * (amount / 2 - 1));
    while (style.pictures[index][1] == 2) {
        index--;
        if (index < 0) index = amount / 2 - 1;
    }
    style.pictures[index][1]++;
    return index;
}

/**
 * changes the style of the board depending on the selected theme
 */
function changeThemeBoard(): void {
    if (style == styleTheme[0]) changeThemeCv();
    else if (style == styleTheme[1]) changeThemeGa();
    else if (style == styleTheme[2]) changeThemeDp();
    else changeThemeFo();
}

/**
 * applies the style for the selected theme
 */
function changeThemeCv(): void {
    if (chosenPlayer == 1) changeHeader(style.playerBlue, 'Blue', 'Orange');
    else changeHeader(style.playerOrange, 'Blue', 'Orange');
    changeStyleBackground();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleExitEventListener();
    changeStyleDialog();
}

function changeThemeGa(): void {
    changeHeader();
    changeStyleBackground();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleExitEventListener();
    changeStyleDialog();
}

function changeThemeDp(): void {
    changeHeader();
    changeStyleBackground();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleExitEventListener();
    changeStyleDialog();
}

function changeThemeFo(): void {
    changeHeader();
    changeStyleBackground();
    changeStyleScore(style.scoreFont);
    changeStylePlayer();
    changeStyleExit('exitButton', style.scoreFont, style.buttonBorderColor);
    changeStyleExitEventListener();
    changeStyleDialog(style.scoreFont, '600');
}

/**
 * applies the style to the header, fitting to the selected theme
 * @param player is the source for the image in the header
 * @param nameBlue is the name shown in the scoreboard in the header
 * @param nameOrange is the name shown in the scoreboard in the header
 */
function changeHeader(player: string = '/assets/themes/all_themes/player_white.svg', nameBlue: string = '', nameOrange: string = ''): void {
    let headerRef = document.getElementById('header') as HTMLElement | HTMLStyleElement;
    headerRef.innerHTML = '';
    headerRef.innerHTML += playerScoreTemplate(style.playerBlue, style.playerOrange, nameBlue, nameOrange, scoreBlue, scoreOrange);
    headerRef.innerHTML += currentPlayerTemplate(player);
    headerRef.innerHTML += exitGameTemplate(style.exitImage);
    style.headerColor ? headerRef.style.backgroundColor = style.headerColor : '';
    document.querySelectorAll<HTMLElement>('p').forEach((p) => {
        p.style.fontFamily = style.fontFamily;
        if (!p.classList.contains('player__blue--text') && !p.classList.contains('player__orange--text') && !p.classList.contains('player__blue--number') && !p.classList.contains('player__orange--number')) {
            p.style.color = style.textColor;
        }
    });
}

/**
 * apllies the style to the background
 */
function changeStyleBackground(): void {
    let bodyRef = document.querySelector<HTMLElement>('body');
    if (bodyRef) bodyRef.style.backgroundColor = style.bgColor;
}

/**
 * applies the style to the score board in the header and the game over screen
 * @param font is the font for the fitting theme
 * @param id is the id for the score board either in the header or game over screen
 */
export function changeStyleScore(font: string = style.fontFamily, id: string = 'scoreBoard'): void {
    let scoreRef = document.getElementById(id) as HTMLStyleElement;
    let blueRef = document.getElementById('scoreBlue') as HTMLStyleElement;
    let orangeRef = document.getElementById('scoreOrange') as HTMLStyleElement;
    scoreRef.style.backgroundColor = style.scoreBoardBg;
    scoreRef.style.borderRadius = style.scoreRadius;
    blueRef.style.fontFamily = font;
    orangeRef.style.fontFamily = font;
}

/**
 * applies the style of the current player, in the middle of the header
 */
function changeStylePlayer(): void {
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
 * applies the style to the exit button in the header and the return button in the endscreen
 * @param id is the id for the button to open the dialog or move back to settings in the game over screen
 * @param font is the font family for the text in the button
 * @param color is the color for the text in the button
 */
export function changeStyleExit(id: string = 'exitButton', font: string = style.fontFamily, color: string = style.textColor): void {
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
 * adds an event listener to the exit button to open the dialog & to add a shadow if the player hovers over it
 * @param id is the id for the exit button to give it an event listener
 */
function changeStyleExitEventListener(id: string = 'exitButton'): void {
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

/**
 * adds an event listener to change the style of the exit button if the player hovers over it, depending on the selected theme
 * @param id is the id for the exit button to give it an event listener
 */
function changeStyleExitHoverEventListener(id: string = 'exitButton'): void {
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
 * applies the size & border radius to the cards, depending on the selected theme
 * @param amount is the size of the chosen option
 */
function changeStyleCard(): void {
    document.querySelectorAll<HTMLButtonElement>('.card').forEach((cardRef) => {
        cardRef.style.width = style.width;
        cardRef.style.height = style.height;
        cardEventListener(cardRef);
        const cardImgRef = cardRef.querySelector<HTMLElement>('.card__cover--back');
        if (style.cardRadius && cardImgRef) cardImgRef.style.borderRadius = style.cardRadius;
    });
}

/**
 * adds event listener to each card to show the picture if clicked
 * @param cardRef is the card to give an event listener
 */
function cardEventListener(cardRef: HTMLButtonElement): void {
    cardRef.addEventListener("click", () => {
        if (isLocked || cardRef.classList.contains('is_flipped')) return;
        cardRef.classList.add('is_flipped');
        const pictureKey = cardRef.querySelector<HTMLImageElement>('[data-picture]')?.dataset.picture;
        if (pictureKey !== undefined) setValueCards(pictureKey, cardRef);
    });
}

/**
 * stores the first and second flipped card
 * @param pictureKey identifies the picture shown on the card
 * @param card is the flipped card
 */
function setValueCards(pictureKey: string, card: HTMLButtonElement): void {
    if (pictureOne != null) {
        pictureTwo = pictureKey;
        cardTwo = card;
        checkChosenCards(currentPlayer == 1 ? 'scoreBlue' : 'scoreOrange');
    } else {
        pictureOne = pictureKey;
        cardOne = card;
    }
}

/**
 * checks if the value of both stored cards is identical
 * @param id is the id of the score for the current player
 */
function checkChosenCards(id: string): void {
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
function changePlayer(): void {
    if (style == styleTheme[0]) changePlayerCv();
    else changePlayerGaDpFo();
}

/**
 * changes the player icon for the first theme
 */
function changePlayerCv(): void {
    const playerRef = document.getElementById('currentPlayer') as HTMLImageElement;
    if (currentPlayer == 1) {
        playerRef.src = style.playerOrange;
        currentPlayer = 2;
    } else {
        playerRef.src = style.playerBlue;
        currentPlayer = 1;
    }
}

/**
 * changes the player icon for the second, third and fourth theme
 */
function changePlayerGaDpFo(): void {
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
function turnCard(): void {
    const cardRefOne = cardOne;
    const cardRefTwo = cardTwo;
    if (cardRefOne && cardRefTwo) {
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
 * checks which player is active to incease its score
 * @param id is the id of the score for the current player
 */
function increaseScore(id: string): void {
    if (currentPlayer == 1) increaseBlue(id);
    else increaseOrange(id);
}

/**
 * raises the score of the blue player
 * @param id is the id of the score for the blue player
 */
function increaseBlue(id: string): void {
    if (cardOne && cardTwo) {
        const scoreRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
        scoreBlue++;
        scoreRef.innerHTML = `${scoreBlue}`;
        cardOne.style.outline = '5px solid var(--player-blue-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardOne.style.borderRadius = '17px' : 'none';
        cardTwo.style.outline = '5px solid var(--player-blue-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardTwo.style.borderRadius = '17px' : 'none';
        checkScore();
    }
}

/**
 * raises the score of the orange player
 * @param id is the id of the score for the orange player
 */
function increaseOrange(id: string): void {
    if (cardOne && cardTwo) {
        const scoreRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
        scoreOrange++;
        scoreRef.innerHTML = `${scoreOrange}`;
        cardOne.style.outline = '5px solid var(--player-orange-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardOne.style.borderRadius = '17px' : 'none';
        cardTwo.style.outline = '5px solid var(--player-orange-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardTwo.style.borderRadius = '17px' : 'none';
        checkScore();
    }
}

/**
 * nullifies the akkumulator for the selected cards
 */
function resetChosenCards(): void {
    pictureOne = null;
    cardOne = null;
    pictureTwo = null;
    cardTwo = null;
}