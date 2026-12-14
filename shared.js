// might use this some day idk
setInterval(() => {
    const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff0000', '#00ff00', '#800080'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomBlink = document.querySelector('.blink');
    if (randomBlink) {
        randomBlink.style.color = randomColor;
    }
}, 500);

// snow stuff
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let area = document.querySelector('.snowflake-area');
    if (!area) {
        area = document.createElement('div');
        area.className = 'snowflake-area';
        area.setAttribute('aria-hidden', 'true');
        document.body.appendChild(area);
    }

    const rand = (min, max) => min + Math.random() * (max - min);

    const groups = window.innerWidth < 768
        ? [['', 60], ['_md', 15], ['_lg', 10]]
        : [['', 150], ['_md', 40], ['_lg', 25]];

    for (const [cls, count] of groups) {
        for (let i = 0; i < count; i++) {
            const flake = document.createElement('div');
            flake.className = 'snowflake' + (cls ? ' ' + cls : '');
            flake.textContent = '❄️';

            flake.style.left = rand(-5, 100).toFixed(2) + 'vw';

            if (Math.random() < 0.5) {
                flake.style.filter = 'blur(' + rand(0.2, 1).toFixed(1) + 'px)';
            }

            const flickrDur = rand(2, 4);
            const flickrDelay = -rand(0, 2);
            const fallDur = rand(10, 30);
            const fallDelay = -rand(0, 20);
            flake.style.animation =
                'flicker ' + flickrDur.toFixed(1) + 's ease-in-out ' + flickrDelay.toFixed(1) + 's infinite, ' +
                'fall ' + fallDur.toFixed(1) + 's linear ' + fallDelay.toFixed(1) + 's infinite';

            area.appendChild(flake);
        }
    }
})();