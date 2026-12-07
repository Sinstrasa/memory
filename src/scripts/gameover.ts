// Passe Style von Winner, Draw & Game Over an

import { scoreBlue, scoreOrange, amount, style } from "./gameboard";
import { styleTheme } from "./interfaces";
import { chosenPlayer } from "./variables";
import { endscreenTemplate, endscreenTextTemplate, endscreenImageDrawTemplate, endscreenTextDrawTemplate, gameOverTemplate, gameOverImageTemplate, gameOverTextTemplate, showScoreTemplate } from "./template";

export function checkScore() {
    if (scoreBlue + scoreOrange == amount / 2) {
        if (chosenPlayer == 1) checkScoreBlue();
        else checkScoreOrange();
    }
}

function checkScoreBlue() {
    if (scoreBlue == scoreOrange) draw();
    else {
        if (scoreBlue > scoreOrange) win(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)');
        else if (style == styleTheme[0]) lose(style.winnerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)', 'Blue', 'Orange');
        else lose(style.playerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)');
    }
}

function win(winner: string, text: string, winColor: string) {
    const endscreenRef = document.getElementById('endscreen') as HTMLElement;
    endscreenStyle(winner, text, winColor);
    endscreenRef.classList.add('slide_down');
}

function endscreenStyle(winner: string, text: string, winColor: string) {
    const endscreenRef = document.getElementById('endscreen') as HTMLElement | HTMLStyleElement;
    endscreenRef.style.backgroundColor = style.bgColor;
    endscreenRef.innerHTML = endscreenTemplate(winner);
    const winnerRef = document.getElementById('winner') as HTMLElement;
    winnerRef.innerHTML = endscreenTextTemplate(text);
    const winPlayerRef = document.getElementById('winningPlayer') as HTMLStyleElement;
    winPlayerRef.style.color = winColor;
    const returnRef = document.getElementById('return') as HTMLButtonElement;
    returnRef.addEventListener("click", () => {window.location.href = "/pages/settings.html"});
}

function lose(winner: string, text: string, winColor: string, nameBlue: string = '', nameOrange: string = '') {
    const endscreenRef = document.getElementById('endscreen') as HTMLElement;
    const gameOverRef = document.getElementById('gameOver') as HTMLElement | HTMLStyleElement;
    if (style == styleTheme[0]) gameOverRef.innerHTML = gameOverTemplate(gameOverImageTemplate());
    else gameOverRef.innerHTML = gameOverTemplate(gameOverTextTemplate());
    gameOverRef.style.backgroundColor = style.bgColor;
    const scoreRef = document.getElementById('finalScore') as HTMLElement;
    scoreRef.innerHTML = showScoreTemplate(style.playerBlue, style.playerOrange, nameBlue, nameOrange, scoreBlue, scoreOrange);
    endscreenStyle(winner, text, winColor);
    gameOverRef.classList.add('slide_down');
    setTimeout(() => { endscreenRef.classList.add('slide_down'); }, 3000);
}

function checkScoreOrange() {
    if (scoreOrange == scoreBlue) draw();
    else {
        if (scoreOrange > scoreBlue) win(style.playerOrange, 'ORANGE PLAYER', 'var(--player-orange-color)');
        else if (style == styleTheme[0]) lose(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)', 'Blue', 'Orange');
        else lose(style.winnerBlue, 'BLUE PLAYER', 'var(--player-blue-color)');
    }
}

function draw() {
    const endscreenRef = document.getElementById('endscreen') as HTMLElement;
    endscreenRef.innerHTML = endscreenTemplate(style.winnerDraw);
    const winnerRef = document.getElementById('winner') as HTMLElement;
    if (style == styleTheme[0]) winnerRef.innerHTML = endscreenImageDrawTemplate();
    else winnerRef.innerHTML = endscreenTextDrawTemplate();
    endscreenRef.classList.add('slide_down');
}