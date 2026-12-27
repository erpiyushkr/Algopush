// Plays the step-by-step animations in the LeetCode posts.
// Without this script the finished table and all steps are shown as plain text.
document.querySelectorAll('.step-anim').forEach(function (box) {
    var steps = box.querySelectorAll('.anim-steps li');
    var cells = box.querySelectorAll('.anim-cell');
    var play = box.querySelector('.anim-play');
    var back = box.querySelector('.anim-back');
    var next = box.querySelector('.anim-next');
    var count = box.querySelector('.anim-count');
    var list = box.querySelector('.anim-steps');
    var last = steps.length;
    var step = 1, timer = null, stoppedByUser = false;

    function draw() {
        cells.forEach(function (c) {
            c.classList.toggle('wait', step < +c.dataset.show);
            c.classList.toggle('mark', step >= +c.dataset.mark);
            c.classList.toggle('focus', c.dataset.focus.split(' ').indexOf(String(step)) >= 0);
        });
        steps.forEach(function (s, i) { s.classList.toggle('now', i + 1 === step); });
        count.textContent = 'Step ' + step + ' of ' + last;
        back.disabled = step === 1;
        next.disabled = step === last;
        play.textContent = timer ? 'Pause' : step === last ? 'Replay' : 'Play';
        list.setAttribute('aria-live', timer ? 'off' : 'polite');
    }
    function stop() { clearTimeout(timer); timer = null; draw(); }
    function start() { clearTimeout(timer); timer = setTimeout(tick, 1500 + steps[step - 1].textContent.length * 45); draw(); }
    function tick() {
        timer = null;
        if (step < last) step++;
        if (step < last) start(); else draw();
    }
    function move(by) { stoppedByUser = true; step = Math.min(last, Math.max(1, step + by)); stop(); }

    play.addEventListener('click', function () {
        if (timer) { stoppedByUser = true; stop(); return; }
        stoppedByUser = false;
        if (step === last) step = 1;
        start();
    });
    back.addEventListener('click', function () { move(-1); });
    next.addEventListener('click', function () { move(1); });
    box.classList.add('ready');
    draw();

    // Play once when it scrolls into view, unless the visitor prefers less motion.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        new IntersectionObserver(function (e) {
            var seen = e[e.length - 1].isIntersecting;
            if (seen && !timer && !stoppedByUser && step < last) start();
            else if (!seen && timer) stop();
        }, { threshold: 0.5 }).observe(box);
    }
});
