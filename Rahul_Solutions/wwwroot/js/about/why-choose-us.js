
document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(".wcu-reveal");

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

                    entry.target.classList.add("wcu-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    elements.forEach(function (element) {

        element.classList.add("wcu-animate");

        observer.observe(element);

    });


    // Staggered animation for feature cards

    const cards = document.querySelectorAll(
        ".wcu-advantages .wcu-reveal"
    );

    cards.forEach(function (card, index) {

        const delay = (index % 4) * 100;

        card.style.transitionDelay = `${delay}ms`;

    });

});
