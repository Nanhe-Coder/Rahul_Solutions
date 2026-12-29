document.addEventListener("DOMContentLoaded", function () {

    const sections =
        document.querySelectorAll(".reveal-section");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    sections.forEach(function (section) {

        section.classList.add("animate-ready");

        observer.observe(section);

    });

});