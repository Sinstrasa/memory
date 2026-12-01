import '../main.scss';
import '../styles/pages/_gameboard.scss';
import { chosenTheme, chosenPlayer, chosenBoard } from '../main';
import { Theme } from './interfaces';
import { cvTheme, gaTheme, dpTheme, foTheme } from './interfaces';
import { cardTemplate } from './template';

initialise();

function initialise() {
    initialiseBoard();
}

function initialiseBoard() {
    let boardRef = document.getElementById('board') as HTMLElement;
    let index:number = 1;
    boardRef.innerHTML = '';
    changeSizeOfBoard();
    let style: Theme = chosenStyle();
    let amount: number = chosenCards();
    for (let subindex: number = 1; subindex <= amount; subindex++) {
        boardRef.innerHTML += cardTemplate(style.cardCover, style.pictures[index-1], index);
        if (subindex % 2 == 0) index++;
    }
}

function changeSizeOfBoard() {
    let boardRef = document.getElementById('board') as HTMLStyleElement;
    switch (chosenBoard) {
        case 3:
            boardRef.style.height = '750px';
            boardRef.style.width = '750px';
            break;
        case 2:
            boardRef.style.height = '530px';
            boardRef.style.width = '750px';
            break;
        default:
            boardRef.style.height = '530px';
            boardRef.style.width = '530px';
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