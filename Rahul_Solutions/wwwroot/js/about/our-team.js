
document.addEventListener("DOMContentLoaded", function () {

    initializeTeamAnimation();

    initializeProfileModal();

    initializeTeamGallery();

});


/* =========================
   Scroll Animation
========================== */

function initializeTeamAnimation() {

    const elements = document.querySelectorAll(
        ".ot-reveal"
    );

    if (elements.length === 0) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "ot-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    elements.forEach(function (element) {

        element.classList.add("ot-animate");

        observer.observe(element);

    });

}


/* =========================
   Team Member Profile Modal
========================== */

function initializeProfileModal() {

    const profileButtons = document.querySelectorAll(
        ".ot-profile-btn"
    );

    const modalElement = document.getElementById(
        "otProfileModal"
    );

    const modalName = document.getElementById(
        "otModalName"
    );

    const modalDesignation = document.getElementById(
        "otModalDesignation"
    );

    const modalDescription = document.getElementById(
        "otModalDescription"
    );

    const modalImage = document.getElementById(
        "otModalImage"
    );

    if (!modalElement ||
        !modalName ||
        !modalDesignation ||
        !modalDescription ||
        !modalImage) {

        return;

    }

    if (typeof bootstrap === "undefined") {

        console.error("Bootstrap JS is not loaded.");

        return;

    }

    const profileModal =
        bootstrap.Modal.getOrCreateInstance(
            modalElement
        );

    let lastTrigger = null;

    profileButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            lastTrigger = button;

            const name = button.dataset.name;

            const designation =
                button.dataset.designation;

            const description =
                button.dataset.description;

            const image = button.dataset.image;


            // Display member information

            modalName.textContent = name;

            modalDesignation.textContent = designation;

            modalDescription.textContent = description;

            modalImage.src = image;

            modalImage.alt = name;


            // Open Bootstrap Modal

            profileModal.show();

        });

    });


    modalElement.addEventListener(
        "hidden.bs.modal",
        function () {

            modalImage.removeAttribute("src");

            if (lastTrigger) {
                lastTrigger.focus();
            }

        }
    );

}


/* =========================
   Team Gallery Modal
========================== */

function initializeTeamGallery() {

    const galleryCards = document.querySelectorAll(
        ".ot-gallery-card"
    );

    const modalElement = document.getElementById(
        "otGalleryModal"
    );

    const modalImage = document.getElementById(
        "otGalleryImage"
    );

    const modalTitle = document.getElementById(
        "otGalleryTitle"
    );

    if (!modalElement || !modalImage || !modalTitle) {
        return;
    }

    if (typeof bootstrap === "undefined") {
        return;
    }

    const galleryModal =
        bootstrap.Modal.getOrCreateInstance(
            modalElement
        );

    let lastTrigger = null;

    galleryCards.forEach(function (card) {

        card.addEventListener("click", function () {

            lastTrigger = card;

            const imagePath = card.dataset.image;

            const imageTitle = card.dataset.title;

            modalImage.src = imagePath;

            modalImage.alt = imageTitle;

            modalTitle.textContent = imageTitle;

            galleryModal.show();

        });

    });


    modalElement.addEventListener(
        "hidden.bs.modal",
        function () {

            modalImage.removeAttribute("src");

            if (lastTrigger) {
                lastTrigger.focus();
            }

        }
    );

}
