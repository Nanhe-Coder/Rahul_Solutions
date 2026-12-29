
document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(".mv-reveal");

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

                    entry.target.classList.add("mv-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    elements.forEach(function (element) {

        element.classList.add("mv-animate");

        observer.observe(element);

    });

});
