import '../main.scss';
import '../styles/pages/_gameboard.scss';
import '../styles/abstract/_colors.scss';
import { chosenTheme, chosenPlayer, chosenBoard, loadFromLocalStorage } from '../main';
import { Theme, cvTheme, gaTheme, dpTheme, foTheme } from './interfaces';
import { cardTemplate, playerScoreTemplate, currentPlayerTemplate, exitGameTemplate } from './template';

let style: Theme;

initialise();

function initialise() {
    loadFromLocalStorage();
    style = chosenStyle();
    changeThemeBoard();
    initialiseBoard();
}

function initialiseBoard() {
    let boardRef = document.getElementById('board') as HTMLElement;
    let index: number = 1;
    boardRef.innerHTML = '';
    changeSizeOfBoard();
    let amount: number = chosenCards();
    for (let subindex: number = 1; subindex <= amount; subindex++) {
        boardRef.innerHTML += cardTemplate(style.cardCover, style.pictures[index - 1], subindex, index);
        if (subindex % 2 == 0) index++;
    }
    document.querySelectorAll<HTMLElement>('.card__cover--back').forEach((card) => {
        card.style.backgroundColor = style.cardBg;
    });
    changeStyleCard(amount);
}

function changeSizeOfBoard() {
    let boardRef = document.getElementById('board') as HTMLStyleElement;
    switch (chosenBoard) {
        case 3:
            boardRef.style.height = '765px';
            boardRef.style.width = '765px';
            boardRef.style.gap = '6px'
            break;
        case 2:
            boardRef.style.height = '540px';
            boardRef.style.width = '765px';
            boardRef.style.gap = '6px'
            break;
        default:
            boardRef.style.height = '540px';
            boardRef.style.width = '540px';
            boardRef.style.gap = '16px'
            break;
    }
}

function chosenStyle() {
    switch (chosenTheme) {
        case 4:
            return foTheme;
        case 3:
            return dpTheme;
        case 2:
            return gaTheme;
        default:
            return cvTheme;
    }
}

function chosenCards() {
    switch (chosenBoard) {
        case 3:
            return 36;
        case 2:
            return 24;
        default:
            return 16;
    }
}

function changeThemeBoard() {
    changeStyleBoard();
    changeHeader('/assets/themes/all_themes/player_white.svg');
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
}

function changeStyleBoard() {
    let bodyRef = document.querySelector<HTMLElement>('body');
    if (bodyRef) bodyRef.style.backgroundColor = style.bgColor;
}

function changeHeader(player: string = '', nameBlue: string = '', nameOrange: string = '') {
    let headerRef = document.getElementById('header') as HTMLElement | HTMLStyleElement;
    headerRef.innerHTML = '';
    headerRef.innerHTML += playerScoreTemplate(style.playerBlue, style.playerOrange, nameBlue, nameOrange);
    headerRef.innerHTML += currentPlayerTemplate(player);
    headerRef.innerHTML += exitGameTemplate(style.exitImage);
    if (style.headerColor) headerRef.style.backgroundColor = style.headerColor;
    else headerRef.style.backgroundColor = '';
    document.querySelectorAll<HTMLElement>('p').forEach((p) => {
        p.style.fontFamily = style.fontFamily;
        if (!p.classList.contains('player__blue--text') && !p.classList.contains('player__orange--text')) {
            p.style.color = style.textColor;
        }
    });
}

function changeStyleScore(background: string = "var(--home-color-text)", border: string = '10px') {
    let scoreRef = document.getElementById('scoreBoard') as HTMLStyleElement;
    scoreRef.style.backgroundColor = background;
    scoreRef.style.borderRadius = border;
}

function changeStylePlayer() {
    let playerRef = document.getElementById('currentPlayer') as HTMLStyleElement;
    playerRef.style.borderRadius = '3px';
    playerRef.style.padding = '4px 8px';
    if (chosenPlayer == 1) playerRef.style.backgroundColor = "var(--player-blue-color)";
    else playerRef.style.backgroundColor = "var(--player-orange-color)";
}

function changeStyleExit(border: string = '10px') {
    let exitRef = document.getElementById('exitButton') as HTMLStyleElement;
    if (style.buttonBorderColor) exitRef.style.border = `3px solid ${style.buttonBorderColor}`;
    else exitRef.style.border = 'none';
    exitRef.style.borderRadius = border;
    exitRef.style.backgroundColor = style.buttonColor;
}

function changeStyleCard(amount: number) {
    for (let subindex = 1; subindex <= amount; subindex++) {
        let cardRef = document.getElementById('cardNr' + subindex.toString()) as HTMLStyleElement;
        let cardImgRef = document.getElementById('cardImage' + subindex.toString()) as HTMLStyleElement;
        cardRef.style.width = style.width;
        cardRef.style.height = style.height;
        if (style.cardRadius) cardImgRef.style.borderRadius = style.cardRadius;
    }
}