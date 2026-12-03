import '../main.scss';

export let chosenTheme: number = 1;
export let chosenPlayer: number | null = null;
export let chosenBoard: number | null = null;

export function setChosenTheme(index: number) {
    chosenTheme = index;
}

export function setChosenPlayer(index: number) {
    chosenPlayer = index;
}

export function setChosenBoard(index: number) {
    chosenBoard = index;
}

export function saveToLocalStorage(variable: number, index: number) {
    switch (variable) {
        case 1:
            localStorage.setItem('chosenTheme', index.toString());
            break;
        case 2:
            localStorage.setItem('chosenPlayer', index.toString());
            break;
        default:
            localStorage.setItem('chosenBoard', index.toString());
            break;
    }
}

export function loadFromLocalStorage() {
    chosenTheme = Number(localStorage.getItem('chosenTheme'));
    chosenPlayer = Number(localStorage.getItem('chosenPlayer'));
    chosenBoard = Number(localStorage.getItem('chosenBoard'));

}