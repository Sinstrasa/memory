import { scoreBlue, scoreOrange, amount, style, changeStyleScore, changeStyleExit } from "./gameboard";
import { styleTheme } from "./interfaces";
import { chosenPlayer } from "./variables";
import { endscreenTemplate, endscreenTextTemplate, endscreenTextDrawTemplate, gameOverTemplate, showScoreTemplate } from "./template";

/**
 * checks if all cards have been revealed and if the player is blue or orange
 */
export function checkScore() {
    if (scoreBlue + scoreOrange !== amount / 2) return;
    chosenPlayer === 1 ? checkScoreBlue() : checkScoreOrange();
}

/**
 * checks if the score reveals a draw or a win or a loss for blue 
 */
function checkScoreBlue() {
    if (scoreBlue == scoreOrange) draw();
    else if (scoreBlue > scoreOrange) win(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)');
    else style === styleTheme[0]
        ? lose(style.winnerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)', 'Blue', 'Orange')
        : lose(style.winnerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)');
}

/**
 * gives an animation to the endscreen once it has been styled
 */
function win(winner: string, text: string, winColor: string) {
    endscreenStyle(winner, text, winColor);
    getElement('endscreen').classList.add('slide_down');
}

/**
 * styles the endscreen depending who won and which theme has been selected
 */
function endscreenStyle(winner: string, text: string, winColor: string) {
    const endscreenRef = getElement('endscreen');
    endscreenRef.style.backgroundColor = style.winnerBg;
    endscreenRef.innerHTML = endscreenTemplate(winner);
    getElement('winner').innerHTML = endscreenTextTemplate(text);
    getElement<HTMLElement>('winnerText').style.fontFamily = style.fontFamily;
    getElement<HTMLElement>('winningPlayer').style.color = winColor;
    changeStyleExit('return');
    if (style == styleTheme[3]) endscreenStyleFood();
    addReturnListener();
}

/**
 * styles the game over screen, slides it down and slides the endscreen down aswell
 */
function lose(winner: string, text: string, winColor: string, nameBlue: string = '', nameOrange: string = '') {
    const endscreenRef = getElement('endscreen');
    const gameOverRef = getElement('gameOver');
    gameOverRef.innerHTML = gameOverTemplate();
    const gameOverTitleRef = getElement<HTMLElement>('gameOverTitle');
    gameOverTitleRef.style.fontFamily = style.fontFamily;
    gameOverTitleRef.style.fontWeight = style.fontWeight;
    getElement('finalScore').innerHTML = showScoreTemplate(style.playerBlue, style.playerOrange, nameBlue, nameOrange, scoreBlue, scoreOrange);
    endscreenStyle(winner, text, winColor);
    styleGameOver(gameOverRef, gameOverTitleRef);
    gameOverRef.classList.add('slide_down');
    setTimeout(() => { endscreenRef.classList.add('slide_down'); }, 3000);
}

/**
 * fits the style of the game over screen depending on the selected style
 */
function styleGameOver(gameOverRef: HTMLElement, titleRef: HTMLElement) {
    if (style == styleTheme[3]) {
        gameOverRef.style.backgroundColor = style.backHoverColor;
        titleRef.style.color = style.bgColor;
        changeStyleScore(style.scoreFont, 'scoreBoardGameOver');
        return;
    }
    gameOverRef.style.backgroundColor = style.winnerBg;
    titleRef.style.color = style.winnerTitle;
    changeStyleScore(style.fontFamily, 'scoreBoardGameOver');
}

/**
 * styles the endscreen, fitting to the fourth theme
 */
function endscreenStyleFood() {
    changeStyleExit('return', style.scoreFont, style.buttonBorderColor);
    const returnRef = getElement<HTMLStyleElement>('return');
    const returnTextRef = getElement<HTMLStyleElement>('returnText');
    const winningPlayerRef = getElement<HTMLStyleElement>('winningPlayer');
    const iconRef = getElement<HTMLElement>('winnerIcon');
    const winnerTextRef = document.querySelector<HTMLElement>('#winnerText, .winner__intro');
    returnRef.style.backgroundColor = style.backHoverColor;
    returnTextRef.style.color = style.backTextColor;
    winningPlayerRef.style.color = style.dialogText;
    winningPlayerRef.style.fontFamily = style.fontFamily;
    iconRef.style.padding = '24px 30px';
    iconRef.style.backgroundColor = style.cardBg;
    if (winnerTextRef) winnerTextRef.style.color = style.winnerText ?? style.exitColor;
}

/**
 * checks if the score reveals a draw or a win or a loss for orange
 */
function checkScoreOrange() {
    if (scoreOrange == scoreBlue) draw();
    else if (scoreOrange > scoreBlue) win(style.winnerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)');
    else style == styleTheme[0]
        ? lose(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)', 'Blue', 'Orange')
        : lose(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)');
}

/**
 * styles the endscreen for a draw
 */
function draw() {
    const endscreenRef = getElement('endscreen');
    endscreenRef.innerHTML = endscreenTemplate(style.winnerDraw);
    endscreenRef.style.backgroundColor = style.winnerBg;
    getElement('winner').innerHTML = endscreenTextDrawTemplate();
    const drawRef = getElement<HTMLElement>('draw');
    drawRef.style.fontSize = '128px';
    drawRef.style.color = style.winnerTitle;
    drawRef.style.fontFamily = style.fontFamily;
    style == styleTheme[3] ? endscreenStyleFood() : changeStyleExit('return');
    addReturnListener();
    endscreenRef.classList.add('slide_down');
}

/**
 * returns a reference, with the sent id
 */
function getElement<T extends HTMLElement = HTMLElement>(id: string): T {
    return document.getElementById(id) as T;
}

/**
 * gives the return button an event listener to send the player back to the settings
 */
function addReturnListener() {
    getElement<HTMLButtonElement>('return')
        .addEventListener("click", () => { window.location.href = "/pages/settings.html" });
}