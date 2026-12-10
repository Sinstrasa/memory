import { style } from "./gameboard";

/**
 * adds event listener for the dialog to prevent event bubbling & to close the dialog
 */
export function dialogEventListener(): void {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    let propagationRef = document.getElementById('propagation') as HTMLDialogElement;
    dialogRef.addEventListener("click", () => { closeAnimation() });
    propagationRef.addEventListener("click", (event) => { stopPropagation(event) });
}

/**
 * to exit the game, opens the dialog and offers the player to keep playing or end the game
 */
export function openDialog(): void {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    dialogRef?.showModal();
}

/**
 * closes the dialog to let the player keep playing or to send the player back to the settings page
 */
export function closeDialog(): void {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    dialogRef?.close();
}

/**
 * prevents event bubbling and lets the dialog close if clicked away from it
 */
export function stopPropagation(event: MouseEvent): void {
    event.stopPropagation();
}

/**
 * slides the dialog up before it gets closed
 */
export function closeAnimation(): void {
    let dialogRef = document.getElementById('dialog') as HTMLDialogElement;
    dialogRef.classList.add('slide_up');
    dialogRef.addEventListener("animationend", () => {
        dialogRef.classList.remove('slide_up');
        closeDialog();
    }, { once: true }
    );
}

/**
 * applies style to the dialog, depending on the selected theme
 * @param font is the font family of the text
 * @param weight is the font weight of the text
 */
export function changeStyleDialog(font: string = style.fontFamily, weight: string = '700'): void {
    let dialogRef = document.querySelector<HTMLStyleElement>("dialog");
    let questionRef = document.getElementById('question');
    if (dialogRef) dialogRef.style.borderRadius = style.dialogRadius + 'px';
    if (questionRef) {
        questionRef.style.fontFamily = style.fontFamily;
        questionRef.style.color = style.dialogText;
        questionRef.style.fontWeight = weight;
    }
    changeStyleBack(font);
    changeStyleQuit(font);
}

/**
 * applies style to the back button
 * @param font is the font family of the text
 */
export function changeStyleBack(font: string = style.fontFamily): void {
    let backRef = document.getElementById('backButton') as HTMLElement | HTMLStyleElement;
    let backTextRef = document.getElementById('backText') as HTMLElement | HTMLStyleElement;
    backRef.style.backgroundColor = style.backColor;
    backRef.style.padding = style.buttonsPadding;
    backRef.style.border = style.buttonBorder;
    backRef.style.borderRadius = `${parseFloat(style.dialogRadius) / 2}px`;
    backTextRef.innerHTML = style.backText;
    backTextRef.style.fontSize = style.buttonsSize;
    backTextRef.style.color = style.backTextColor;
    backTextRef.style.fontFamily = font;
    backTextRef.style.fontWeight = '700';
    changeStyleBackListener();
}

/**
 * adds event listener to change the style of the back button & to close the dialog
 */
export function changeStyleBackListener(): void {
    let backRef = document.getElementById('backButton') as HTMLElement | HTMLStyleElement;
    let backTextRef = document.getElementById('backText') as HTMLElement | HTMLStyleElement;
    backRef.addEventListener("mouseenter", () => {
        backRef.style.backgroundColor = style.backHoverColor;
        if (style.backHoverTextColor) backTextRef.style.color = style.backHoverTextColor;
    });
    backRef.addEventListener("mouseleave", () => {
        backRef.style.backgroundColor = style.backColor;
        backTextRef.style.color = style.backTextColor;
    });
    backRef.addEventListener("click", () => { closeAnimation() });
}

/**
 * applies style to the quit button, depending on the selected theme
 * @param font is the font family of the text
 */
export function changeStyleQuit(font: string = style.fontFamily): void {
    let exitRef = document.getElementById('quitButton') as HTMLElement | HTMLStyleElement;
    let exitTextRef = document.getElementById('quitText') as HTMLElement | HTMLStyleElement;
    exitRef.style.backgroundColor = style.exitColor;
    exitRef.style.padding = style.buttonsPadding
    exitRef.style.border = style.buttonBorder;
    exitRef.style.borderRadius = `${parseInt(style.dialogRadius) / 2}px`;
    exitTextRef.innerHTML = style.exitText;
    exitTextRef.style.fontSize = style.buttonsSize;
    exitTextRef.style.color = style.exitTextColor;
    exitTextRef.style.fontFamily = font;
    exitTextRef.style.fontWeight = '700';
    changeStyleQuitListener();
}

/**
 * adds event listener to change the style of the quit button & to send the player to the settings page
 */
export function changeStyleQuitListener(): void {
    let exitRef = document.getElementById('quitButton') as HTMLElement | HTMLStyleElement;
    let exitTextRef = document.getElementById('quitText') as HTMLElement | HTMLStyleElement;
    exitRef.addEventListener("mouseenter", () => {
        exitRef.style.backgroundColor = style.exitHoverColor;
        if (style.exitHoverTextColor) exitTextRef.style.color = style.exitHoverTextColor;
    });
    exitRef.addEventListener("mouseleave", () => {
        exitRef.style.backgroundColor = style.exitColor;
        exitTextRef.style.color = style.exitTextColor;
    });
    exitRef.addEventListener("click", () => {
        closeDialog(); window.location.href = "./settings.html";
    })
}