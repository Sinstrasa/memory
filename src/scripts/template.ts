export function optionTemplate(id: string, index: number, option: string) {
    return `<li id="${id + index.toString()}">
        <input type="radio" name="${id}" id="${option}" />
        <p>${option}</p>
        </li>`;
}

export function selectedOptionTemplate() {
    return `<img src="/public/assets/images/arrow.svg" alt="Selected Option Arrow">`
}

export function cardTemplate(cover:string, face:string, index:number) {
    return `<button class="card" id="cardNr${index.toString()}">
        <section class="card__inner">
          <div class="card__cover">
            <img
              src="${cover}"
              alt="Face of the Card"
            />
          </div>
          <div class="card__cover card__cover--back">
            <img  id="pictureNr${index.toString()}"
              src="${face}"
              alt="Picture of the Card"
            />
          </div>
        </section>
      </button>`;
}