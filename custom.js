try {
    var io = new IntersectionObserver(
        function (e) {
            e.forEach(function (x) {
                if (x.isIntersecting) {
                    x.target.classList.add("on");
                    io.unobserve(x.target);
                }
            });
        },
        { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach(function (el, i) {
        el.style.transitionDelay = (i % 3) * 90 + "ms";
        io.observe(el);
    });
} catch (e) {
    document.querySelectorAll(".rv").forEach(function (el) {
        el.classList.add("on");
    });
}
