import './main.scss';

initialise();

/**
 * loads the function to clear the local storage & adds link to button
 */
function initialise(): void {
    clearLocalStorage();
    toSettings();
}

/**
 * empties the local storage
 */
function clearLocalStorage(): void {
    localStorage.clear();
}

/**
 * Sends the user to the settings
 */
function toSettings(): void {
    let playRef = document.getElementById('playButton') as HTMLElement;
    playRef.addEventListener("click", () => { window.location.href = "./settings.html"; });
}