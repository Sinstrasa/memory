import '../styles/abstract/_colors.scss';

export function optionTemplate(id: string, index: number, option: string) {
  return `<li id="${id + index.toString()}">
        <input type="radio" name="${id}" class="radio_button" id="${option}" />
        <p>${option}</p>
        </li>`;
}

export function selectedOptionTemplate() {
  return `<img src="./assets/images/arrow.svg" alt="Selected Option Arrow">`
}

export function cardTemplate(cover: string, face: string, amount: number, index: number) {
  return `<button class="card" id="cardNr${amount}">
        <span class="card__inner">
          <div class="card__cover">
            <img src="${cover}" alt="Face of the Card"/>
          </div>
          <div class="card__cover card__cover--back" id="cardImage${amount}">
            <img id="pictureNr${index}" src="${face}" alt="Picture of the Card"/>
          </div>
        </span>
      </button>`;
}

export function playerScoreTemplate(imageBlue: string, imageOrange: string, playerBlue: string = '', playerOrange: string = '', scoreBlue: number, scoreOrange: number, addon: string = '') {
  return `<section class="player" id="scoreBoard${addon}">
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

export function currentPlayerTemplate(imagePlayer: string = './assets/themes/all_themes/player_white.svg') {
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
          <img id="exitImage"
            src="${imageExit}"
            alt="Exit Icon"/>
          <p id="exitButtonText">Exit game</p>
        </button>
      </section>`;
}

export function gameOverTemplate() {
  return `<section class="game_over__content">
        <p class="game_over__title" id="gameOverTitle">Game Over</p>
        <div class="final_score" id="finalScore"></div>
      </section>`;
}

export function showScoreTemplate(imageBlue: string, imageOrange: string, playerBlue: string = '', playerOrange: string = '', scoreBlue: number, scoreOrange: number) {
  return `<p>Final Score</p>
        ${playerScoreTemplate(imageBlue, imageOrange, playerBlue, playerOrange, scoreBlue, scoreOrange, 'GameOver')}`;
}

export function endscreenTemplate(playerIcon: string) {
  return `<section class="endscreen__content">
        <img class="confetti" id="confetti" src="./assets/themes/code_vibe_theme/confetti.png">
        <div class="winner" id="winner">
        </div>
        <img class="winner_icon" id="winnerIcon" src="${playerIcon}" alt="Winner Icon">
        <button class="exit_button" id="return">
          <p id="returnText">Back to Start</p>
        </button>
      </section>`;
}

export function endscreenTextTemplate(playerColor: string) {
  return `<p class="winner__intro" id="winnerText">The winner is</p>
        <p class="winner__player" id="winningPlayer">${playerColor}</p>`;
}

export function endscreenTextDrawTemplate() {
  return `<p class="winner__intro" id="winnerIntro">It's a</p>
        <p id="draw" >DRAW</p>`;
}