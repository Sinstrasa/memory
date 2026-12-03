import './main.scss';

initialise();

function initialise() {
    toSettings();
}

function toSettings() {
    let playRef = document.getElementById('playButton') as HTMLElement;
    playRef.addEventListener("click", () => { window.location.href = "/pages/settings.html"; });
}