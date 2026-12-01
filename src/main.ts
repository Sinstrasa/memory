import './main.scss';

export let chosenTheme: number = 1;
export let chosenPlayer: number | null = null;
export let chosenBoard: number | null = null;

export function setChosenVariable(variable:number, index:number) {
    variable = index;
}