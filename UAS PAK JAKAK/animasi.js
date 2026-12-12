document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("animasi-ready");

    const revealTargets = document.querySelectorAll(
        ".card, form, blockquote, .bg-light.p-4"
    );

    const revealTarget = function (target) {
        target.classList.add("is-revealed");
    };

    if (!("IntersectionObserver" in window)) {
        revealTargets.forEach(revealTarget);
    } else {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    revealTarget(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealTargets.forEach(function (target) {
            observer.observe(target);
        });
    }

    document.querySelectorAll(".btn").forEach(function (button) {
        button.addEventListener("pointerdown", function () {
            button.classList.add("is-squashed");
        });

        ["pointerup", "pointerleave", "pointercancel"].forEach(function (eventName) {
            button.addEventListener(eventName, function () {
                button.classList.remove("is-squashed");
            });
        });
    });

    document.querySelectorAll(".navbar-brand, .badge, .bi").forEach(function (element) {
        element.addEventListener("pointerenter", function () {
            element.classList.remove("is-secondary-action");
            void element.offsetWidth;
            element.classList.add("is-secondary-action");
        });
    });

    document.querySelectorAll("input, select, textarea").forEach(function (field) {
        field.addEventListener("focus", function () {
            field.closest(".mb-3")?.classList.add("is-staging");
        });
    });
});
