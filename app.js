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

    const email = byId('email');
    email.textContent = data.personal.email;
    email.href = `mailto:${data.personal.email}`;
    byId('socials').innerHTML = data.personal.socials.map(s =>
        `<a class="button" href="${esc(s.url)}">${esc(s.name)}</a>`).join('');

    // --- Focus areas ---
    byId('disciplines').innerHTML = data.disciplines.map(d => `
        <article class="discipline">
            <h2>${esc(d.title)}</h2>
            <p>${esc(d.description)}</p>
            ${list(d.tools, 'tools')}
            <a href="#${esc(d.proofId)}">See it in ${esc(d.proof)}</a>
        </article>`).join('');

    // --- Projects ---
    byId('project-list').innerHTML = data.projects.map(p => `
        <article class="project" id="${esc(p.id)}">
            <div class="project-intro">
                <h3>${esc(p.title)}</h3>
                <p class="areas">${p.areas.map(esc).join(' and ')}</p>
                <p class="summary">${esc(p.summary)}</p>
                ${p.link ? `<a href="${esc(p.link)}">${esc(p.linkLabel)}</a>` : ''}
            </div>
            <div class="project-work">
                <h4>${esc(p.role)}</h4>
                ${list(p.work, 'work')}
                <p class="stack">${p.stack.map(esc).join(', ')}</p>
            </div>
            <figure class="flow">
                <figcaption>${esc(p.flowTitle)}</figcaption>
                <ol>${p.flow.map(step => `<li><strong>${esc(step.name)}</strong><span>${esc(step.note)}</span></li>`).join('')}</ol>
            </figure>
            ${p.image ? `<img class="screenshot" src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" width="1600" height="947">` : ''}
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
        </ul>`;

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

    // --- Run each flow diagram once it is on screen ---
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry =>
            entry.target.classList.toggle('running', entry.isIntersecting)), { threshold: 0.4 });
        document.querySelectorAll('.flow').forEach(flow => observer.observe(flow));
    }
}());
