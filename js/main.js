/* ==========================================
   PARA GABRIANA
   Control principal de las escenas
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const welcomeScreen = document.getElementById("welcomeScreen");
    const birthdayScreen = document.getElementById("birthdayScreen");
    const giftScreen = document.getElementById("giftScreen");

    const envelope = document.getElementById("openEnvelope");
    const continueButton = document.getElementById("continueButton");
    const birthdayContinue = document.getElementById("birthdayContinue");

    if (
        !welcomeScreen ||
        !birthdayScreen ||
        !giftScreen ||
        !envelope ||
        !continueButton ||
        !birthdayContinue
    ) {
        console.error("No se encontraron todos los elementos necesarios.");
        return;
    }

    let currentTransition = false;

    function changeScene(currentScene, nextScene) {

        if (currentTransition) return;

        currentTransition = true;

        currentScene.classList.add("scene-exit");

        window.setTimeout(() => {

            currentScene.hidden = true;
            currentScene.classList.remove("scene-exit");

            nextScene.hidden = false;
            nextScene.classList.add("scene-enter");

            window.setTimeout(() => {
                nextScene.classList.remove("scene-enter");
                currentTransition = false;
            }, 900);

        }, 500);
    }

    // Escena 1: carta → cumpleaños
    continueButton.addEventListener("click", () => {

        if (!envelope.classList.contains("is-opening")) {
            return;
        }

        changeScene(welcomeScreen, birthdayScreen);

    });

    // Escena 2: cumpleaños → regalo
    birthdayContinue.addEventListener("click", () => {

        changeScene(birthdayScreen, giftScreen);

    });

});