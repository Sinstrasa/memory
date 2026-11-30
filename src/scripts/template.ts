export function optionTemplate(id: string, index: number, option: string) {
    return `<li id="${id + index.toString()}">
        <input type="radio" name="${id}" id="${option}" />
        <p>${option}</p>
        </li>`;
}

export function selectedOptionTemplate() {
    return `<img src="/public/assets/images/arrow.svg" alt="Selected Option Arrow">`
}