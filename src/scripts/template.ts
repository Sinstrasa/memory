import '../styles/abstract/_colors.scss';

/**
 * adds the selectable option to the settings page
 * @param category identifies the type of setting
 * @param key is the option's stable identifier
 * @param option is the name of the selectable option
 * @returns an html code to render the options
 */
export function optionElementId(category: string, key: string): string {
  return `option-${category}-${key}`;
}

export function optionTemplate(category: string, key: string, option: string): string {
  const id = optionElementId(category, key);
  return `<li id="${id}">
        <input type="radio" name="${category}" class="radio_button" id="${id}-input" />
        <p>${option}</p>
        </li>`;
}

/**
 * adds an arrow to the selected option
 * @returns an image tag to show which option got selected
 */
export function selectedOptionTemplate(): string {
  return `<img src="./assets/images/arrow.svg" alt="Selected Option Arrow">`
}

/**
 * adds a card with the sent style to the board
 * @param cover is the image of the back of the card
 * @param face is the image of the face of the card
 * @param pictureKey identifies the picture shown on the card
 * @returns an html code to render a card
 */
export function cardTemplate(cover: string, face: string, pictureKey: number): string {
  return `<button class="card">
        <span class="card__inner">
          <div class="card__cover">
            <img src="${cover}" alt="Face of the Card"/>
          </div>
          <div class="card__cover card__cover--back">
            <img data-picture="${pictureKey}" src="${face}" alt="Picture of the Card"/>
          </div>
        </span>
      </button>`;
}

/**
 * adds a score board to the header and the game over screen in the board page
 * @param imageBlue is the image of the blue player
 * @param imageOrange is the image of the orange player
 * @param playerBlue is the name of the blue player if the first theme is selected
 * @param playerOrange is the name of the orange player if the first theme is selected
 * @param scoreBlue is the amount of points earned by blue
 * @param scoreOrange is the amount of points earned by orange
 * @param addon is used to differenciate the score board in the header and the game over screen
 * @returns an html code to render the score board
 */
export function playerScoreTemplate(imageBlue: string, imageOrange: string, playerBlue: string = '', playerOrange: string = '', scoreBlue: number, scoreOrange: number, addon: string = ''): string {
  return `<section class="player" id="scoreBoard${addon}">
        <div class="player__blue" id="bluePlayer">
          <img
            src="${imageBlue}"
            alt="Blue Player"/>
          <p class="player__blue--text">${playerBlue}</p>
          <p class="player__blue--number" id="scoreBlue">${scoreBlue}</p>
        </div>
        <div class="player__orange" id="orangePlayer">
          <img
            src="${imageOrange}"
            alt="Orange Player"/>
          <p class="player__orange--text">${playerOrange}</p>
          <p class="player__orange--number" id="scoreOrange">${scoreOrange}</p>
        </div>
      </section>`;
}

/**
 * adds a sign to show which player's turn it is in the header of the board page
 * @param imagePlayer is the image of the player
 * @returns an html code to present who's turn it is
 */
export function currentPlayerTemplate(imagePlayer: string = './assets/themes/all_themes/player_white.svg'): string {
  return `<section class="active_player">
        <p id="headerMiddle">Current Player:</p>
        <img id="currentPlayer"
          src="${imagePlayer}"
          alt="Current Player"/>
      </section>`;
}

/**
 * adds a button to open a dialog in the header of the board page
 * @param imageExit is the image of the exit icon
 * @returns an html code to render an exit button
 */
export function exitGameTemplate(imageExit: string): string {
  return `<section>
        <button class="exit_button" id="exitButton">
          <img id="exitImage"
            src="${imageExit}"
            alt="Exit Icon"/>
          <p id="exitButtonText">Exit game</p>
        </button>
      </section>`;
}

/**
 * adds text to the game over screen in the board page
 * @returns an html code to render the game over screen
 */
export function gameOverTemplate(): string {
  return `<section class="game_over__content">
        <p class="game_over__title" id="gameOverTitle">Game Over</p>
        <div class="final_score" id="finalScore"></div>
      </section>`;
}

/**
 * adds a score board in the game over screen of the board page
 * @param imageBlue is the image of the blue player
 * @param imageOrange is the image of the orange player
 * @param playerBlue shows the name of the blue player, if the first theme is selected
 * @param playerOrange shows the name of the orange player, if the first theme is selected
 * @param scoreBlue shows the earned points of blue
 * @param scoreOrange shows the earned points of orange
 * @returns an html code to render the score board in the game over screen
 */
export function showScoreTemplate(imageBlue: string, imageOrange: string, playerBlue: string = '', playerOrange: string = '', scoreBlue: number, scoreOrange: number): string {
  return `<p>Final Score</p>
        ${playerScoreTemplate(imageBlue, imageOrange, playerBlue, playerOrange, scoreBlue, scoreOrange, 'GameOver')}`;
}

/**
 * adds text to the endscreen of the board game
 * @param playerIcon is the image of the winning player
 * @returns an html code to render content of the endscreen
 */
export function endscreenTemplate(playerIcon: string): string {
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

/**
 * adds text if a player has won in the endscreen
 * @param playerColor is the name of the winning color
 * @returns an html code to render the winner in the endscreen
 */
export function endscreenTextTemplate(playerColor: string): string {
  return `<p class="winner__intro" id="winnerText">The winner is</p>
        <p class="winner__player" id="winningPlayer">${playerColor}</p>`;
}

/**
 * adds text to the endscreen if both players got the same amount of points
 * @returns an html code to the endscreen if no player has won
 */
export function endscreenTextDrawTemplate(): string {
  return `<p class="winner__intro" id="winnerIntro">It's a</p>
        <p id="draw" >DRAW</p>`;
}