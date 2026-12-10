import '../main.scss';

export let chosenTheme: number | null = null;
export let chosenPlayer: number | null = null;
export let chosenBoard: number | null = null;

/**
 * sets the chosen option to the fitting number
 */
export function setChosenTheme(index: number): void {
    chosenTheme = index;
}

export function setChosenPlayer(index: number): void {
    chosenPlayer = index;
}

export function setChosenBoard(index: number): void {
    chosenBoard = index;
}

/**
 * saves the options in the local storage to use later on
 * @param variable checks which option is meant
 * @param index is the number to given to the option
 */
export function saveToLocalStorage(variable: number, index: number): void {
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

/**
 * loads the chosen option from the local storage
 */
export function loadFromLocalStorage(): void {
    chosenTheme = Number(localStorage.getItem('chosenTheme'));
    chosenPlayer = Number(localStorage.getItem('chosenPlayer'));
    chosenBoard = Number(localStorage.getItem('chosenBoard'));

}