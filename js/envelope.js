/* ==========================================
   PARA GABRIANA
   Apertura e interacción de la carta
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const envelope = document.getElementById("openEnvelope");

    // Verificar que el sobre exista.
    if (!envelope) {
        console.error("No se encontró el elemento de la carta.");
        return;
    }

    let envelopeOpened = false;


    /* ==========================================
       1. FUNCIÓN PARA ABRIR EL SOBRE
       ========================================== */

    function openEnvelope() {

        if (envelopeOpened) return;

        envelopeOpened = true;

        envelope.classList.add("is-opening");

        envelope.setAttribute("aria-label", "Carta abierta");

        envelope.setAttribute("aria-disabled", "true");

    }


    /* ==========================================
       2. ABRIR EL SOBRE CON RATÓN O TÁCTIL
       ========================================== */

    envelope.addEventListener("click", (event) => {

        // Evitar que los clics en el botón interior
        // activen nuevamente la apertura del sobre.
        if (event.target.closest("#continueButton")) return;

        openEnvelope();

    });


    /* ==========================================
       3. ABRIR EL SOBRE CON EL TECLADO
       ========================================== */

    envelope.addEventListener("keydown", (event) => {

        // El botón interior gestiona su propio teclado.
        if (event.target.closest("#continueButton")) return;

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openEnvelope();

        }

    });

});