
document.addEventListener("DOMContentLoaded", function () {

    initializeScrollAnimation();

    initializeGalleryFilter();

    initializeImageModal();

});


/* =========================
   Scroll Animation
========================== */

function initializeScrollAnimation() {

    const elements = document.querySelectorAll(
        ".infra-reveal"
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
                        "infra-visible"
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

        element.classList.add("infra-animate");

        observer.observe(element);

    });

}


/* =========================
   Gallery Filter
========================== */

function initializeGalleryFilter() {

    const filterButtons = document.querySelectorAll(
        ".infra-filter-btn"
    );

    const galleryItems = document.querySelectorAll(
        ".infra-gallery-item"
    );

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            // Remove active class from all buttons

            filterButtons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });


            // Activate selected button

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // Filter gallery images

            galleryItems.forEach(function (item) {

                const itemCategory = item.dataset.category;

                const isVisible =
                    selectedCategory === "all" ||
                    selectedCategory === itemCategory;

                item.hidden = !isVisible;

            });

        });

    });

}


/* =========================
   Bootstrap Image Modal
========================== */

function initializeImageModal() {

    const galleryCards = document.querySelectorAll(
        ".infra-gallery-card"
    );

    const modalElement = document.getElementById(
        "infraImageModal"
    );

    const modalImage = document.getElementById(
        "infraModalImage"
    );

    const modalTitle = document.getElementById(
        "infraModalTitle"
    );

    if (!modalElement || !modalImage || !modalTitle) {
        return;
    }

    if (typeof bootstrap === "undefined") {

        console.error("Bootstrap JS is not loaded.");

        return;
    }

    const imageModal = bootstrap.Modal.getOrCreateInstance(
        modalElement
    );

    let lastTrigger = null;

    galleryCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const imagePath = card.dataset.image;

            const imageTitle = card.dataset.title;

            lastTrigger = card;

            modalImage.src = imagePath;

            modalImage.alt = imageTitle;

            modalTitle.textContent = imageTitle;

            imageModal.show();

        });

    });


    // Clear image after modal closes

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
