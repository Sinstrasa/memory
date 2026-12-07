import './main.scss';

initialise();

/**
 * loads the relevant functions
 */
function initialise() {
    toSettings();
}

/**
 * Sends the user to the settings
 */
function toSettings() {
    let playRef = document.getElementById('playButton') as HTMLElement;
    playRef.addEventListener("click", () => { window.location.href = "/pages/settings.html"; });
}