/* ------------------------------------------------------------------ */
/* Modal — "See how it works"                                         */
/* Vanilla JS only, no dependencies.                                  */
/* ------------------------------------------------------------------ */

(function () {
    var modal = document.getElementById("howModal");
    var openBtn = document.getElementById("seeHowBtn");
    var closeBtn = document.getElementById("modalClose");
    var video = document.getElementById("modalVideo");

    if (!modal || !openBtn || !closeBtn) return;

    function openModal() {
        modal.hidden = false;
        // Force a reflow so the transition plays
        void modal.offsetWidth;
        modal.classList.add("is-open");
        // Prevent background scroll while modal is open
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
        // Stop the video from playing once the modal is hidden
        if (video && video.src) {
            video.src = "";
        }
        // Hide the overlay after the transition completes
        setTimeout(function () {
            modal.hidden = true;
        }, 250);
    }

    openBtn.addEventListener("click", function (e) {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener("click", closeModal);

    // Close when clicking outside the modal box (on the overlay)
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden && modal.classList.contains("is-open")) {
            closeModal();
        }
    });
})();