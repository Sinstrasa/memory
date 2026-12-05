import '../styles/abstract/_colors.scss';

export function optionTemplate(id: string, index: number, option: string) {
  return `<li id="${id + index.toString()}">
        <input type="radio" name="${id}" id="${option}" />
        <p>${option}</p>
        </li>`;
}

export function selectedOptionTemplate() {
  return `<img src="/assets/images/arrow.svg" alt="Selected Option Arrow">`
}

export function cardTemplate(cover: string, face: string, amount: number, index: number) {
  return `<button class="card" id="cardNr${amount.toString()}">
        <section class="card__inner">
          <div class="card__cover">
            <img src="${cover}" alt="Face of the Card"/>
          </div>
          <div class="card__cover card__cover--back" id="cardImage${amount.toString()}">
            <img id="pictureNr${index.toString()}" src="${face}" alt="Picture of the Card"/>
          </div>
        </section>
      </button>`;
}

export function playerScoreTemplate(imageBlue: string, imageOrange: string, playerBlue: string = '', playerOrange: string = '', scoreBlue: number, scoreOrange: number) {
  return `<section class="player" id="scoreBoard">
        <div class="player__blue" id="bluePlayer">
          <img
            src="${imageBlue}"
            alt="Blue Player"/>
          <p class="player__blue--text">${playerBlue}</p>
          <p class="player__blue--text" id="scoreBlue">${scoreBlue}</p>
        </div>
        <div class="player__orange" id="orangePlayer">
          <img
            src="${imageOrange}"
            alt="Orange Player"/>
          <p class="player__orange--text">${playerOrange}</p>
          <p class="player__orange--text" id="scoreOrange">${scoreOrange}</p>
        </div>
      </section>`;
}

export function currentPlayerTemplate(imagePlayer: string = '/assets/themes/all_themes/player_white.svg') {
  return `<section class="active_player">
        <p id="headerMiddle">Current Player:</p>
        <img id="currentPlayer"
          src="${imagePlayer}"
          alt="Current Player"/>
      </section>`;
}

export function exitGameTemplate(imageExit: string) {
  return `<section>
        <button class="exit_button" id="exitButton">
          <img
            src="${imageExit}"
            alt="Exit Icon"/>
          <p id="exitGameText">Exit game</p>
        </button>
      </section>`;
}