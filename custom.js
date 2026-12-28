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

var rm = matchMedia('(prefers-reduced-motion:reduce)'), EASE = 'cubic-bezier(.2,.7,.2,1)';
function shut(el) { var sm = el.querySelector('summary'), cs = getComputedStyle(el); return sm.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth) }
function go(el, opening) {
    var from = el.offsetHeight; if (el._a) el._a.cancel(); el.style.overflow = 'hidden'; var to;
    if (opening) { el.open = true; el._closing = false; to = el.offsetHeight } else { el._closing = true; to = shut(el) }
    el._a = el.animate({ height: [from + 'px', to + 'px'] }, { duration: opening ? 520 : 420, easing: EASE });
    el._a.onfinish = function () { if (!opening) el.open = false; el._closing = false; el._a = null; el.style.overflow = ''; el.style.height = '' }
}
d.querySelectorAll('details').forEach(function (el) { el.querySelector('summary').addEventListener('click', function (ev) { if (rm.matches || !el.animate) return; ev.preventDefault(); go(el, !(el.open && !el._closing)) }) });
