import { scoreBlue, scoreOrange, amount, style, changeStyleScore, changeStyleExit } from "./gameboard";
import { styleTheme } from "./interfaces";
import { endscreenTemplate, endscreenTextTemplate, endscreenTextDrawTemplate, gameOverTemplate, showScoreTemplate } from "./template";

/**
 * checks if all cards have been revealed and plays the function to render the game over screen & endscreen
 */
export function checkScore(): void {
    if (scoreBlue + scoreOrange !== amount / 2) return;
    else if (scoreBlue == scoreOrange) draw();
    else if (scoreBlue > scoreOrange) {
        if (style == styleTheme[0]) win(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)', 'Blue', 'Orange');
        else win(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)');
    
    } else {
        if (style == styleTheme[0]) win(style.winnerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)', 'Blue', 'Orange');
        else win(style.winnerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)');
    }
}

/**
 * renders the game over screen & gives animation to game over screen & endscreen
 * @param winner is the image of the winning player
 * @param text is the name of the winning player
 * @param winColor is the color of the winning player
 * @param nameBlue if the first theme is selected, it gives the name of blue to the score board in the game over screen
 * @param nameOrange if the first theme is selected, it gives the name of orange to the score board in the game over screen
 */
function win(winner: string, text: string, winColor: string, nameBlue: string = '', nameOrange: string = ''): void {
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
 * styles the endscreen depending who won & which theme has been selected
 * @param winner is the image of the winning player
 * @param text is the name of the winning player
 * @param winColor is the color of the winning player
 */
function endscreenStyle(winner: string, text: string, winColor: string): void {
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
 * applies style to the game over screen, depending on the selected theme
 * @param gameOverRef is the reference of the game over screen
 * @param titleRef is the reference of the text in the game over screen
 */
function styleGameOver(gameOverRef: HTMLElement, titleRef: HTMLElement): void {
    if (style == styleTheme[3]) {
        gameOverRef.style.backgroundColor = style.backHoverColor;
        titleRef.style.color = style.bgColor;
        changeStyleScore(style.scoreFont, 'scoreBoardGameOver');
        return;
    }
    if (style == styleTheme[0]) {
        const confettiRef = document.getElementById('confetti') as HTMLStyleElement;
        confettiRef.style.display = 'block';
    }
    gameOverRef.style.backgroundColor = style.winnerBg;
    titleRef.style.color = style.winnerTitle;
    changeStyleScore(style.fontFamily, 'scoreBoardGameOver');
}

/**
 * applies style to the endscreen if the fourth theme is selected
 */
function endscreenStyleFood(): void {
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
 * applies style to the endscreen if no player has won
 */
function draw(): void {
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
function addReturnListener(): void {
    getElement<HTMLButtonElement>('return')
        .addEventListener("click", () => { window.location.href = "./settings.html" });
}