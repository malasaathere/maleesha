/**
 * Renders the portfolio from PORTFOLIO_DATA (data.js) and wires up the page controls.
 */
(function () {
    const data = PORTFOLIO_DATA;
    const byId = id => document.getElementById(id);
    const esc = value => String(value ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
    const list = (items, className) => `<ul class="${className}">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;

    // --- Site and personal details ---
    document.title = data.site.title;
    document.querySelector('[data-brand]').textContent = data.site.brand;
    document.querySelector('[data-logo]').src = data.assets.logo;
    document.querySelectorAll('[data-text]').forEach(el => { el.textContent = data.personal[el.dataset.text]; });

    document.querySelectorAll('[data-statement]').forEach(el => { el.textContent = data.statement[el.dataset.statement]; });

    const email = byId('email');
    email.textContent = data.personal.email;
    email.href = `mailto:${data.personal.email}`;
    byId('socials').innerHTML = data.personal.socials.map(s =>
        `<a href="${esc(s.url)}">${esc(s.name)}</a>`).join('');

    // --- Pen drawings ---
    const pen = (className, viewBox, paths, stretch) =>
        `<svg class="pen ${className}" viewBox="${viewBox}" ${stretch ? 'preserveAspectRatio="none"' : ''} aria-hidden="true">${paths.map(d => `<path d="${d}"/>`).join('')}</svg>`;

    const drawings = {
        // Build and release loop
        loop: ['M150 78C118 26 26 12 16 74c-8 58 88 66 132 6 40-56 128-74 138-12 9 62-86 76-134 14', 'M62 14 88 26 70 48', 'M246 136 218 124 234 102'],
        // Angle brackets
        code: ['M92 22C64 42 38 60 14 78c26 18 52 34 80 54', 'M178 10c-16 42-36 86-52 132', 'M210 24c26 16 52 34 78 54-26 20-50 36-76 56'],
        // Padlock
        lock: ['M84 70c44-5 92-5 136-1 2 24 2 48-1 72-44 5-90 4-134 1-3-24-3-48 0-76', 'M108 68c-4-30 8-58 42-59 36 0 46 26 43 58', 'M152 92c-13 0-15 17-4 20l-3 16h15l-4-17c10-4 7-19-6-19']
    };

    // Four slightly different boxes, so a row of them looks drawn rather than stamped
    const boxes = [
        'M4 7C60 3 140 5 197 4c-1 28 1 60-1 91C140 98 60 95 3 97 5 66 2 34 5 2',
        'M2 4c62 3 130-1 195 2 2 30-2 58 1 89-66 3-132 0-194 2C1 66 6 36 3 6l14-1',
        'M6 3c58 2 128 0 190 3-3 28 2 58 0 88C134 98 66 94 4 96 2 64 5 34 4 0',
        'M3 6C66 2 134 6 198 3c-2 32 1 62-2 93-62-2-130 3-192-1C6 64 1 36 5 4l10 1'
    ];
    const arrow = 'M2 22C24 15 48 16 74 20M60 7c6 5 10 9 15 13-7 4-12 8-17 14';

    // --- Focus areas ---
    byId('focus').innerHTML = data.disciplines.map(d => `
        <article class="discipline">
            <h2>${esc(d.title)}</h2>
            ${pen('drawing', '0 0 300 152', drawings[d.drawing] || [])}
            <div>
                <p>${esc(d.description)}</p>
                <p class="tools">${d.tools.map(esc).join(', ')}</p>
                <a href="#${esc(d.proofId)}">See it in ${esc(d.proof)}</a>
            </div>
        </article>`).join('');

    // --- Projects (every second one is on black) ---
    byId('project-list').innerHTML = data.projects.map((p, index) => `
        <article class="band project ${index % 2 ? 'dark' : ''}" id="${esc(p.id)}">
            <h2>${esc(p.title)}</h2>
            <div class="summary">
                <p>${esc(p.summary)}</p>
                ${p.link ? `<a href="${esc(p.link)}">${esc(p.linkLabel)}</a>` : ''}
            </div>
            <div class="details">
                <h3>${esc(p.role)}</h3>
                ${list(p.work, 'work')}
                <p class="stack">${p.stack.map(esc).join(', ')}</p>
            </div>
            ${p.image ? `<img class="screenshot" src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" width="1600" height="947">` : ''}
            <figure class="flow">
                <figcaption>${esc(p.flowTitle)}</figcaption>
                <ol>${p.flow.map((step, i) => `
                    <li>
                        <div class="step">${pen('box', '0 0 200 100', [boxes[(i + index) % boxes.length]], true)}<strong>${esc(step.name)}</strong><span>${esc(step.note)}</span></div>
                        ${i < p.flow.length - 1 ? pen('arrow', '0 0 78 40', [arrow]) : ''}
                    </li>`).join('')}
                </ol>
            </figure>
        </article>`).join('');

    byId('more-projects').innerHTML = data.moreProjects.map(p => `
        <li>
            <a href="${esc(p.url)}">${esc(p.title)}</a>
            <p>${esc(p.description)}</p>
            <p class="stack">${esc(p.stack)}</p>
        </li>`).join('');

    // --- Experience ---
    byId('timeline').innerHTML = data.timeline.map(t => `
        <li>
            <span class="year">${esc(t.year)}</span>
            <div>
                <h3>${esc(t.title)}</h3>
                <p class="institution">${esc(t.institution)}</p>
                ${t.description ? `<p>${esc(t.description)}</p>` : ''}
            </div>
        </li>`).join('');

    // --- Creative work (links come from portfolioCategories, edited in projects-editor.html) ---
    byId('creative').innerHTML = `
        <div>
            <h2>${esc(data.creative.title)}</h2>
            <p>${esc(data.creative.description)}</p>
        </div>
        <ul>
            ${data.portfolioCategories.filter(c => c.link).map(c => `<li><a href="${esc(c.link)}">${esc(c.title)}</a></li>`).join('')}
            <li><a href="${esc(data.creative.instagram)}">Instagram</a></li>
            ${data.worksMore?.link ? `<li><a href="${esc(data.worksMore.link)}">${esc(data.worksMore.label)}</a></li>` : ''}
        </ul>
        ${data.works?.length ? `
        <div class="works" role="region" aria-label="Design, video and photography works" tabindex="0">
            <ul>${data.works.map(w => `
                <li>
                    <img src="${esc(w.image)}" alt="${esc(w.description)}" loading="lazy">
                    <h3>${esc(w.title)}</h3>
                    <p>${w.tags.map(esc).join(', ')}</p>
                    ${w.link ? `<a href="${esc(w.link)}">${esc(w.linkLabel || 'View')}<span class="sr-only">: ${esc(w.title)}</span></a>` : ''}
                </li>`).join('')}
            </ul>
        </div>` : ''}`;

    // External links open in a new tab
    document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });

    // The project links in the page address only exist after rendering, so jump to them now
    if (location.hash.length > 1) byId(location.hash.slice(1))?.scrollIntoView();

    // --- Mobile menu ---
    const menuButton = document.querySelector('.menu-button');
    const setMenu = open => {
        menuButton.setAttribute('aria-expanded', open);
        menuButton.textContent = open ? 'Close' : 'Menu';
    };
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    byId('site-nav').addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); }
    });

    // --- Copy email ---
    byId('copy-email').addEventListener('click', async () => {
        const status = byId('copy-status');
        try {
            await navigator.clipboard.writeText(data.personal.email);
            status.textContent = 'Email copied.';
        } catch {
            status.textContent = "Couldn't copy it. Select the address above instead.";
        }
    });

    // --- Draw the pen lines the first time they come on screen ---
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('drawn');
        observer.unobserve(entry.target);
    }), { threshold: 0.3 });
    document.querySelectorAll('.discipline, .flow, .statement, .email-ring').forEach(el => observer.observe(el));
}());
