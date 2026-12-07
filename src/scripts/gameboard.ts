import '../main.scss';
import '../styles/pages/_gameboard.scss';
import '../styles/abstract/_colors.scss';
import { chosenTheme, chosenPlayer, chosenBoard, loadFromLocalStorage } from '../scripts/variables';
import { styleBoard, Theme, styleTheme } from './interfaces';
import { cardTemplate, playerScoreTemplate, currentPlayerTemplate, exitGameTemplate, gameOverTemplate, gameOverImageTemplate, showScoreTemplate, gameOverTextTemplate, endscreenTemplate, endscreenTextDrawTemplate, endscreenImageDrawTemplate, endscreenTextTemplate } from './template';

let style: Theme;
let amount: number;
let pictureOne: string | null;
let cardOne: string | null;
let pictureTwo: string | null;
let cardTwo: string | null;
let scoreBlue: number = 0;
let scoreOrange: number = 0;
let currentPlayer: number;

initialise();

function initialise() {
    loadFromLocalStorage();
    style = styleTheme[chosenTheme - 1];
    if (chosenBoard) amount = styleBoard[chosenBoard - 1].amount;
    if (chosenPlayer) currentPlayer = chosenPlayer;
    resetPictures();
    initialiseBoard();
    changeThemeBoard();
    dialogEventListener();
}

function resetPictures() {
    for (let subindex = 0; subindex < style.pictures.length; subindex++) {
        style.pictures[subindex][1] = 0;
    }
}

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

function changeSizeOfBoard() {
    let boardRef = document.getElementById('board') as HTMLStyleElement;
    if (chosenBoard) {
        boardRef.style.width = styleBoard[chosenBoard - 1].width;
        boardRef.style.height = styleBoard[chosenBoard - 1].height;
        boardRef.style.gap = styleBoard[chosenBoard - 1].gap;
    }
}

function randomNumber() {
    let index: number = Math.floor(Math.random() * (amount / 2 - 1));
    while (style.pictures[index][1] == 2) {
        index--;
        if (index < 0) index = amount / 2 - 1;
    }
    style.pictures[index][1]++;
    return index;
}

function changeThemeBoard() {
    if (style == styleTheme[0]) changeThemeCv();
    else if (style == styleTheme[1]) changeThemeGa();
    else if (style == styleTheme[2]) changeThemeDp();
    else changeThemeFo();
}

function changeThemeCv() {
    if (chosenPlayer == 1) changeHeader(style.playerBlue, 'Blue', 'Orange');
    else changeHeader(style.playerOrange, 'Blue', 'Orange');
    changeStyleBoard();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleDialog();
}

function changeThemeGa() {
    changeHeader();
    changeStyleBoard();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleDialog();
}

function changeThemeDp() {
    changeHeader();
    changeStyleBoard();
    changeStyleScore();
    changeStylePlayer();
    changeStyleExit();
    changeStyleDialog();
}

function changeThemeFo() {
    changeHeader();
    changeStyleBoard();
    changeStyleScore(style.scoreFont);
    changeStylePlayer();
    changeStyleExit(style.scoreFont, style.buttonBorderColor);
    changeStyleDialog(style.scoreFont, '600');
}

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

function changeStyleBoard() {
    let bodyRef = document.querySelector<HTMLElement>('body');
    if (bodyRef) bodyRef.style.backgroundColor = style.bgColor;
}

function changeStyleScore(font: string = style.fontFamily) {
    let scoreRef = document.getElementById('scoreBoard') as HTMLStyleElement;
    let blueRef = document.getElementById('scoreBlue') as HTMLStyleElement;
    let orangeRef = document.getElementById('scoreOrange') as HTMLStyleElement;
    scoreRef.style.backgroundColor = style.scoreBoardBg;
    scoreRef.style.borderRadius = style.scoreRadius;
    blueRef.style.fontFamily = font;
    orangeRef.style.fontFamily = font;
}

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

function changeStyleExit(font: string = style.fontFamily, color: string = style.textColor) {
    let exitRef = document.getElementById('exitButton') as HTMLElement | HTMLStyleElement;
    let exitTextRef = document.getElementById('exitGameText') as HTMLStyleElement;
    if (style.buttonBorderColor) exitRef.style.border = `3px solid ${style.buttonBorderColor}`;
    else exitRef.style.border = 'none';
    exitRef.style.borderRadius = style.scoreRadius;
    exitRef.style.backgroundColor = style.buttonColor;
    exitTextRef.style.fontFamily = font;
    exitTextRef.style.color = color;
    exitRef.addEventListener("click", () => { openDialog() });
}

function changeStyleDialog(font: string = style.fontFamily, weight: string = '700') {
    let dialogRef = document.querySelector<HTMLStyleElement>("dialog");
    let questionRef = document.getElementById('question');
    if (dialogRef) dialogRef.style.borderRadius = style.dialogRadius + 'px';
    if (questionRef) {
        questionRef.style.fontFamily = style.fontFamily;
        questionRef.style.color = style.dialogText;
        questionRef.style.fontWeight = weight;
    }
    changeStyleBack(font);
    changeStyleQuit(font);
}

function changeStyleBack(font: string = style.fontFamily) {
    let backRef = document.getElementById('backButton') as HTMLElement | HTMLStyleElement;
    let backTextRef = document.getElementById('backText') as HTMLElement | HTMLStyleElement;
    backRef.style.backgroundColor = style.backColor;
    backRef.style.padding = style.buttonsPadding;
    backRef.style.border = style.buttonBorder;
    backRef.style.borderRadius = `${parseFloat(style.dialogRadius) / 2}px`;
    backTextRef.innerHTML = style.backText;
    backTextRef.style.fontSize = style.buttonsSize;
    backTextRef.style.color = style.backTextColor;
    backTextRef.style.fontFamily = font;
    backTextRef.style.fontWeight = '700';
    changeStyleBackListener();
}

function changeStyleBackListener() {
    let backRef = document.getElementById('backButton') as HTMLElement | HTMLStyleElement;
    let backTextRef = document.getElementById('backText') as HTMLElement | HTMLStyleElement;
    backRef.addEventListener("mouseenter", () => {
        backRef.style.backgroundColor = style.backHoverColor;
        if (style.backHoverTextColor) backTextRef.style.color = style.backHoverTextColor;
    });
    backRef.addEventListener("mouseleave", () => {
        backRef.style.backgroundColor = style.backColor;
        backTextRef.style.color = style.backTextColor;
    });
    backRef.addEventListener("click", () => { closeAnimation() });
}

function changeStyleQuit(font: string = style.fontFamily) {
    let exitRef = document.getElementById('quitButton') as HTMLElement | HTMLStyleElement;
    let exitTextRef = document.getElementById('quitText') as HTMLElement | HTMLStyleElement;
    exitRef.style.backgroundColor = style.exitColor;
    exitRef.style.padding = style.buttonsPadding
    exitRef.style.border = style.buttonBorder;
    exitRef.style.borderRadius = `${parseInt(style.dialogRadius) / 2}px`;
    exitTextRef.innerHTML = style.exitText;
    exitTextRef.style.fontSize = style.buttonsSize;
    exitTextRef.style.color = style.exitTextColor;
    exitTextRef.style.fontFamily = font;
    exitTextRef.style.fontWeight = '700';
    changeStyleQuitListener();
}

function changeStyleQuitListener() {
    let exitRef = document.getElementById('quitButton') as HTMLElement | HTMLStyleElement;
    let exitTextRef = document.getElementById('quitText') as HTMLElement | HTMLStyleElement;
    exitRef.addEventListener("mouseenter", () => {
        exitRef.style.backgroundColor = style.exitHoverColor;
        if (style.exitHoverTextColor) exitTextRef.style.color = style.exitHoverTextColor;
    });
    exitRef.addEventListener("mouseleave", () => {
        exitRef.style.backgroundColor = style.exitColor;
        exitTextRef.style.color = style.exitTextColor;
    });
    exitRef.addEventListener("click", () => {
        closeDialog(); window.location.href = "/pages/settings.html";
    })
}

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

function cardEventListener(id: string) {
    const cardRef = document.getElementById(id) as HTMLElement;
    if (cardRef) {
        cardRef.addEventListener("click", event => {
            const card = (event.target as HTMLElement).closest(".card") as HTMLButtonElement;
            if (card) card.classList.toggle('is_flipped');
            const pictureId = card.querySelector('img[id^="pictureNr"]')?.id;
            if (pictureId) setValueCards(pictureId, id);
        }, { once: true });
    }
}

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

function checkChosenCards(id: string) {
    if (pictureOne != pictureTwo) {
        changePlayer();
        turnCard();
    } else increaseScore(id);
    resetChosenCards();
}

function changePlayer() {
    if (style == styleTheme[0]) changePlayerCv();
    else changePlayerGaDpFo();
}

function changePlayerCv() {
    const playerRef = document.getElementById('currentPlayer') as HTMLImageElement || HTMLStyleElement;
    if (currentPlayer == 1) {
        playerRef.src = style.playerOrange;
        currentPlayer = 2;
    } else {
        playerRef.src = style.playerBlue;
        currentPlayer = 1;
    }
}

function changePlayerGaDpFo() {
    const playerRef = document.getElementById('currentPlayer') as HTMLImageElement || HTMLStyleElement;
    if (currentPlayer == 1) {
        playerRef.style.backgroundColor = 'var(--player-orange-color)';
        currentPlayer = 2;
    } else {
        playerRef.style.backgroundColor = 'var(--player-blue-color)';
        currentPlayer = 1;
    }
}

function turnCard() {
    if (cardOne && cardTwo) {
        const cardRefOne = document.getElementById(cardOne) as HTMLElement;
        const cardRefTwo = document.getElementById(cardTwo) as HTMLElement;
        cardRefTwo.addEventListener("transitionend", () => {
            cardRefOne.classList.toggle('is_flipped');
            cardRefTwo.classList.toggle('is_flipped');
        }, { once: true });
        cardEventListener(cardOne);
        cardEventListener(cardTwo);
    }
}

function increaseScore(id: string) {
    if (currentPlayer == 1) increaseBlue(id);
    else increaseOrange(id);
}

function increaseBlue(id: string) {
    if (cardOne && cardTwo) {
        const cardRefOne = document.getElementById(cardOne) as HTMLStyleElement;
        const cardRefTwo = document.getElementById(cardTwo) as HTMLStyleElement;
        const scoreRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
        scoreBlue++;
        scoreRef.innerHTML = `${scoreBlue}`;
        cardRefOne.style.border = '5px solid var(--player-blue-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefOne.style.borderRadius = '17px' : 'none';
        cardRefTwo.style.border = '5px solid var(--player-blue-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefTwo.style.borderRadius = '17px' : 'none';
        checkScore();
    }
}

function increaseOrange(id: string) {
    if (cardOne && cardTwo) {
        const cardRefOne = document.getElementById(cardOne) as HTMLStyleElement;
        const cardRefTwo = document.getElementById(cardTwo) as HTMLStyleElement;
        const scoreRef = document.getElementById(id) as HTMLElement | HTMLStyleElement;
        scoreOrange++;
        scoreRef.innerHTML = `${scoreOrange}`;
        cardRefOne.style.border = '5px solid var(--player-orange-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefOne.style.borderRadius = '17px' : 'none';
        cardRefTwo.style.border = '5px solid var(--player-orange-color)';
        style == styleTheme[1] || style == styleTheme[2] ? cardRefTwo.style.borderRadius = '17px' : 'none';
        checkScore();
    }
}

function resetChosenCards() {
    pictureOne = null;
    cardOne = null;
    pictureTwo = null;
    cardTwo = null;
}

function dialogEventListener() {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    let propagationRef = document.getElementById('propagation') as HTMLDialogElement;
    dialogRef.addEventListener("click", () => { closeAnimation() });
    propagationRef.addEventListener("click", (event) => { stopPropagation(event) });
}

function openDialog(): void {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    dialogRef?.showModal();
}

function closeDialog(): void {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    dialogRef?.close();
}

function stopPropagation(event: MouseEvent): void {
    event.stopPropagation();
}

function closeAnimation() {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    dialogRef.classList.add('slide_up');
    dialogRef.addEventListener("animationend", () => {
        dialogRef.classList.remove('slide_up');
        closeDialog();
    }, { once: true }
    );
}

function checkScore() {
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