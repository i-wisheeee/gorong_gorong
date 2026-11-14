window.addEventListener('load', () => {
    const hero = document.querySelector('.main_visual .hero');
    if (!hero) return;

    const canvas = hero.querySelector('.hero_cat');
    const ctx = canvas.getContext('2d');
    const mqTouch = matchMedia('(hover: none) and (pointer: coarse)');
    const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
    const mqSmall = matchMedia('(max-width: 650px)');

    const frameCount = 48;
    const period = 6000;
    const holdDelay = 2000;
    const lerpSpeed = 0.12;

    const frames = [];
    let loaded = false;
    let shownFrame = -1;
    let target = 0.5;
    let curPos = 0.5;
    let phaseStart = 0;
    let holding = false;
    let holdTimer = 0;
    let rafId = 0;
    let axis = '';
    let touchStartX = 0;
    let touchStartY = 0;

    function clamp(v) {
        return Math.min(1, Math.max(0, v));
    }

    function draw(i) {
        if (i === shownFrame || !frames[i] || !frames[i].naturalWidth) return;
        shownFrame = i;
        const img = frames[i];
        const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
        const drawWidth = img.naturalWidth * scale;
        const drawHeight = img.naturalHeight * scale;
        ctx.drawImage(img, (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2, drawWidth, drawHeight);
    }

    function fit() {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(canvas.clientWidth * dpr);
        canvas.height = Math.round(canvas.clientHeight * dpr);
        shownFrame = -1;
        draw(Math.round(curPos * (frameCount - 1)));
    }
    fit();
    window.addEventListener('resize', fit);

    function load(i) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve(img);
            img.src = `img/duckbae/${mqSmall.matches ? 'mobile' : 'pc'}/duk_${String(i).padStart(2, '0')}.webp`;
            frames[i] = img;
        });
    }

    const frontFrame = Math.round((frameCount - 1) / 2);
    load(frontFrame).then(() => {
        draw(frontFrame);
        return Promise.all(Array.from({ length: frameCount }, (_, i) => i === frontFrame ? 0 : load(i)));
    }).then(() => { loaded = true; });

    function tick(time) {
        rafId = requestAnimationFrame(tick);
        if (!loaded) return;
        if (mqTouch.matches && !holding && !mqReduce.matches) {
            target = 0.5 + 0.5 * Math.sin(((time - phaseStart) / period) * 2 * Math.PI);
        }
        curPos += (target - curPos) * lerpSpeed;
        draw(Math.round(curPos * (frameCount - 1)));
    }

    function start() {
        if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function stop() {
        cancelAnimationFrame(rafId);
        rafId = 0;
    }

    function resume() {
        holding = false;
        phaseStart = performance.now() - (Math.asin(Math.min(1, Math.max(-1, curPos * 2 - 1))) / (2 * Math.PI)) * period;
    }

    window.addEventListener('mousemove', (e) => {
        if (!mqTouch.matches) target = clamp(e.clientX / window.innerWidth);
    });

    const hint = hero.querySelector('.hint');
    if (hint) hero.addEventListener('touchstart', () => hint.classList.add('hide'), { once: true, passive: true });

    hero.addEventListener('touchstart', (e) => {
        clearTimeout(holdTimer);
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        axis = '';
    }, { passive: true });

    hero.addEventListener('touchmove', (e) => {
        const x = e.touches[0].clientX;
        if (!axis) {
            const dx = Math.abs(x - touchStartX);
            const dy = Math.abs(e.touches[0].clientY - touchStartY);
            if (dx + dy < 8) return;
            axis = dx > dy ? 'x' : 'y';
            if (axis === 'x') holding = true;
        }
        if (axis === 'x') target = clamp(x / window.innerWidth);
    }, { passive: true });

    function release() {
        if (holding) holdTimer = setTimeout(resume, holdDelay);
    }
    hero.addEventListener('touchend', release);
    hero.addEventListener('touchcancel', release);

    new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
    }).observe(hero);

    resume();
});
