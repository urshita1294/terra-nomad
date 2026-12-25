try {
    var io = new IntersectionObserver(
        function (e) {
            e.forEach(function (x) {
                if (x.isIntersecting) { var t = x.target; t.classList.add('on'); setTimeout(function () { t.style.transitionDelay = '0ms' }, 1400); io.unobserve(t) }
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
