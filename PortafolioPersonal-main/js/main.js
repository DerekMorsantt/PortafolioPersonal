/* =========================================================
   Portafolio — Derek Morales
   Todo el comportamiento del sitio en un solo archivo.
   ========================================================= */

/* ---------- CONFIGURACIÓN: edita aquí tus datos ---------- */
const CONFIG = {
    // Correo donde quieres recibir los mensajes del formulario de contacto.
    // Si lo dejas vacío, la página de contacto muestra solo tus redes.
    email: 'derekmorsan@gmail.com',

    socials: [
        { name: 'GitHub', icon: 'github.svg', url: 'https://github.com/DerekMorsantt' },
        { name: 'Instagram', icon: 'instagram.svg', url: 'https://www.instagram.com/derekmorsantt?igsh=azN5aXhreDNpZDdh' },
        { name: 'LinkedIn', icon: 'linkedin.svg', url: 'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjA2cDdwc21jcGVsYnQyNW41ZmZxazk3Y2J5cWFzOHJnam96M2l1aiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/myPdoRAlad0J2/giphy.gif' },
        { name: 'Behance', icon: 'behance.svg', url: 'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjA2cDdwc21jcGVsYnQyNW41ZmZxazk3Y2J5cWFzOHJnam96M2l1aiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/myPdoRAlad0J2/giphy.gif' },
    ],
};

/* ---------- PROYECTOS: para agregar uno, copia un bloque ---------- */
const PROJECTS = [
    {
        slug: 'hospital',
        title: 'Project 1 : Hospital',
        tags: ['Java', 'Escritorio'],
        description: 'Aplicación de escritorio desarrollada en Java, diseñada para la gestión de citas en un hospital. Cuenta con un sistema de inicio de sesión que solicita usuario y contraseña para garantizar el acceso seguro.',
        repo: 'https://github.com/DerekMorsantt/Hospital-2025',
    },
    {
        slug: 'e-commerce',
        title: 'Project 2 : E-commerce',
        tags: ['HTML', 'CSS'],
        description: 'Página web de e-commerce desarrollada con HTML y CSS. Su diseño está enfocado en la venta de productos variados, desde artículos tecnológicos hasta frutas y otros productos del hogar.',
        repo: 'https://github.com/DerekMorsantt/pruebacortalab',
    },
    {
        slug: 'restaurante',
        title: 'Project 3 : Restaurante',
        tags: ['HTML', 'CSS'],
        description: 'Página web desarrollada con HTML y CSS para ayudar a los usuarios a encontrar restaurantes. Incluye secciones para diferentes tipos de comida y tarjetas informativas con nombre, ubicación y estilo del restaurante.',
        repo: 'https://github.com/DerekMorsantt/lab2prueba',
    },
    {
        slug: 'portafolio-java',
        title: 'Project 4 : Portafolio Java',
        tags: ['Java', 'Consola'],
        description: 'Proyecto en Java que incluye operaciones matemáticas básicas y resolución de ecuaciones de primer y segundo grado. Funciona desde consola y está pensado como una herramienta educativa para practicar programación y lógica.',
        repo: 'https://github.com/DerekMorsantt/PortafolioJava',
    },
    {
        slug: 'lista-de-compras',
        title: 'Project 5 : Lista de compras',
        tags: ['JavaScript', 'HTML', 'CSS'],
        description: 'Proyecto en JavaScript que permite gestionar una lista de compras: agregar, editar y eliminar artículos, y descargar la lista como imagen.',
        repo: 'https://github.com/DerekMorsantt/listaDeCompras',
        demo: 'https://derekmorsantt.github.io/listaDeCompras/',
    },
    {
        slug: 'todos',
        title: 'Todos mis proyectos',
        tags: [],
        description: 'En mi perfil de GitHub están todos mis repositorios públicos: proyectos personales y académicos en Java, HTML, CSS, JavaScript y más.',
        repo: 'https://github.com/DerekMorsantt?tab=repositories',
        repoLabel: 'Ver mi GitHub',
    },
];

/* =========================================================
   Utilidades
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const el = (tag, props = {}, children = []) => {
    const node = Object.assign(document.createElement(tag), props);
    for (const child of [].concat(children)) {
        if (child != null) node.append(child);
    }
    return node;
};

const isTyping = (event) => /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Base de las rutas de imágenes (funciona igual en la raíz o en subcarpetas) */
const ASSETS = new URL('../img/ui/', document.currentScript?.src || location.href).href;

/* =========================================================
   Componentes compartidos
   ========================================================= */

/* Redes sociales: se generan desde CONFIG para no repetirlas en cada página */
function renderSocials() {
    for (const list of $$('[data-socials]')) {
        list.replaceChildren(
            ...CONFIG.socials.map(({ name, icon, url }) =>
                el('li', {}, el('a', { href: url, target: '_blank', rel: 'noopener noreferrer', ariaLabel: name, title: name },
                    el('img', { src: ASSETS + icon, alt: '', width: 40, height: 40, decoding: 'async' })))
            )
        );
    }
}

/* Enlace "GO BACK": vuelve a la página anterior si vino de este mismo sitio */
function initBackLinks() {
    for (const link of $$('[data-back]')) {
        link.addEventListener('click', (event) => {
            const ref = document.referrer && new URL(document.referrer);
            if (ref && ref.origin === location.origin && history.length > 1) {
                event.preventDefault();
                history.back();
            }
        });
    }
}

/* Precarga de páginas internas para que la navegación sea instantánea */
function initPrefetch() {
    if (HTMLScriptElement.supports?.('speculationrules')) {
        const rules = { prefetch: [{ where: { href_matches: '*.html' }, eagerness: 'moderate' }] };
        document.head.append(el('script', { type: 'speculationrules', textContent: JSON.stringify(rules) }));
        return;
    }
    const done = new Set();
    const prefetch = (event) => {
        const link = event.target.closest?.('a[href$=".html"], a[href*=".html#"]');
        if (!link || link.origin !== location.origin) return;
        const url = link.href.split('#')[0];
        if (done.has(url) || url === location.href.split('#')[0]) return;
        done.add(url);
        document.head.append(el('link', { rel: 'prefetch', href: url }));
    };
    document.addEventListener('pointerover', prefetch, { passive: true });
    document.addEventListener('touchstart', prefetch, { passive: true });
}

/* Panel "Click to open" reutilizable (inicio y proyectos) */
function bindReveal(button, panel, onOpen) {
    const open = () => {
        document.body.classList.add('has-open');
        button.hidden = true;
        button.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        panel.focus({ preventScroll: true });
        onOpen?.();
    };
    const close = () => {
        document.body.classList.remove('has-open');
        panel.hidden = true;
        button.hidden = false;
        button.setAttribute('aria-expanded', 'false');
        button.focus({ preventScroll: true });
    };
    button.addEventListener('click', open);
    return { open, close, isOpen: () => !panel.hidden };
}

/* =========================================================
   Páginas
   ========================================================= */

/* ---------- Inicio ---------- */
function initHome() {
    const button = $('#open-about');
    const panel = $('#about');
    if (!button || !panel) return;

    const reveal = bindReveal(button, panel, () => history.replaceState(null, '', '#about'));
    if (location.hash === '#about') reveal.open();

    document.addEventListener('keydown', (event) => {
        if (isTyping(event)) return;
        if (event.key === 'Enter' && !reveal.isOpen() && document.activeElement === document.body) reveal.open();
        if (event.key === 'Escape' && reveal.isOpen()) {
            reveal.close();
            history.replaceState(null, '', location.pathname);
        }
    });
}

/* ---------- Habilidades ---------- */
function initSkills() {
    $$('.skill').forEach((item, i) => item.style.setProperty('--i', i));
}

/* ---------- Proyectos (carrusel) ---------- */
function initProjects() {
    const root = $('#carousel');
    if (!root) return;

    const slideEl = $('.slide', root);
    const prevBtn = $('.arrow--prev', root);
    const nextBtn = $('.arrow--next', root);
    const dotsEl = $('.dots', root);
    const status = $('#carousel-status');
    const slot = $('#planet-slot'); // el botón "Click to open" va sobre el planeta
    const prevPage = root.dataset.prevPage;

    let index = Math.max(0, PROJECTS.findIndex((p) => p.slug === location.hash.slice(1)));
    let opened = false; // al abrir uno, los siguientes se muestran abiertos

    /* Puntos de navegación */
    const dots = PROJECTS.map((project, i) => {
        const dot = el('button', { type: 'button', ariaLabel: `Ir a ${project.title}` });
        dot.addEventListener('click', () => go(i));
        dotsEl.append(el('li', {}, dot));
        return dot;
    });

    function buildCard(project) {
        const actions = el('div', { className: 'card__actions' }, [
            el('a', { className: 'btn', href: project.repo, target: '_blank', rel: 'noopener noreferrer' }, [
                el('img', { src: ASSETS + 'github.svg', alt: '', width: 20, height: 20 }),
                project.repoLabel || 'Ver código',
            ]),
            project.demo
                ? el('a', { className: 'btn btn--solid', href: project.demo, target: '_blank', rel: 'noopener noreferrer' }, 'Ver demo')
                : null,
        ]);
        const tags = project.tags.length
            ? el('ul', { className: 'tags', ariaLabel: 'Tecnologías' }, project.tags.map((t) => el('li', { textContent: t })))
            : null;
        return el('div', { className: 'card', id: `card-${project.slug}`, tabIndex: -1, hidden: true }, [
            tags,
            el('p', { textContent: project.description }),
            actions,
        ]);
    }

    function render(direction) {
        const project = PROJECTS[index];
        const openBtn = el('button', { className: 'open-btn', type: 'button', ariaExpanded: 'false' },
            el('img', { src: ASSETS + 'click-to-open.webp', alt: `Abrir ${project.title}`, width: 259, height: 179 }));
        const card = buildCard(project);
        openBtn.setAttribute('aria-controls', card.id);

        slideEl.replaceChildren(
            el('h2', { className: 'slide__title' }, [
                el('span', { className: 'slide__counter', textContent: `${String(index + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}` }),
                project.title,
            ]),
            card,
        );
        slot.replaceChildren(openBtn);

        const reveal = bindReveal(openBtn, card, () => { opened = true; });
        slideEl._reveal = reveal;
        if (opened) {
            openBtn.hidden = true;
            card.hidden = false;
        }
        document.body.classList.toggle('has-open', opened);

        slideEl.classList.remove('is-next', 'is-prev');
        if (direction && !reducedMotion) {
            void slideEl.offsetWidth; // reinicia la animación
            slideEl.classList.add(direction > 0 ? 'is-next' : 'is-prev');
        }

        dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
        setNav(prevBtn, index > 0 || Boolean(prevPage), index > 0 ? 'Proyecto anterior' : 'Volver a habilidades');
        setNav(nextBtn, index < PROJECTS.length - 1, 'Siguiente proyecto');
        status.textContent = `${project.title}, ${index + 1} de ${PROJECTS.length}`;
        document.title = `${project.title} | Derek Morales`;
        history.replaceState(null, '', `#${project.slug}`);
    }

    function setNav(button, enabled, label) {
        button.disabled = !enabled;
        button.setAttribute('aria-label', label);
    }

    function go(i) {
        if (i === index || i < 0 || i >= PROJECTS.length) return;
        const dir = Math.sign(i - index);
        index = i;
        render(dir);
    }

    const prev = () => (index > 0 ? go(index - 1) : prevPage && (location.href = prevPage));
    const next = () => go(index + 1);

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    /* Teclado: ← → para navegar, Enter abre, Esc cierra */
    document.addEventListener('keydown', (event) => {
        if (isTyping(event) || event.altKey || event.ctrlKey || event.metaKey) return;
        const reveal = slideEl._reveal;
        if (event.key === 'ArrowRight') next();
        else if (event.key === 'ArrowLeft') prev();
        else if (event.key === 'Enter' && reveal && !reveal.isOpen() && document.activeElement === document.body) reveal.open();
        else if (event.key === 'Escape' && reveal?.isOpen()) { opened = false; reveal.close(); }
        else return;
        event.preventDefault();
    });

    /* Deslizar con el dedo en móviles */
    let startX = 0, startY = 0, tracking = false;
    root.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse') return;
        tracking = true; startX = e.clientX; startY = e.clientY;
    }, { passive: true });
    root.addEventListener('pointerup', (e) => {
        if (!tracking) return;
        tracking = false;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
    }, { passive: true });
    root.addEventListener('pointercancel', () => { tracking = false; }, { passive: true });

    /* Rueda del mouse (solo si la página no necesita scroll propio) */
    let wheelLock = 0;
    window.addEventListener('wheel', (e) => {
        if (document.documentElement.scrollHeight > innerHeight + 4) return;
        if (Math.abs(e.deltaY) < 25 || Date.now() < wheelLock) return;
        wheelLock = Date.now() + 700;
        e.deltaY > 0 ? next() : (index > 0 && go(index - 1));
    }, { passive: true });

    window.addEventListener('hashchange', () => {
        const i = PROJECTS.findIndex((p) => p.slug === location.hash.slice(1));
        if (i >= 0) go(i);
    });

    render(0);
}

/* ---------- Contacto ---------- */
function initContact() {
    const form = $('#contact-form');
    const note = $('#form-note');
    if (!form) return;

    if (!CONFIG.email) {
        form.hidden = true;
        note.textContent = 'Escríbeme por cualquiera de mis redes sociales.';
        return;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const subject = data.get('subject').trim();
        const body = `${data.get('message').trim()}\n\n— ${data.get('email').trim()}`;
        location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        note.textContent = 'Se abrió tu aplicación de correo para enviar el mensaje. ¡Gracias!';
        form.reset();
    });
}

/* =========================================================
   Arranque
   ========================================================= */
document.documentElement.classList.replace('no-js', 'js');
renderSocials();
initBackLinks();
initPrefetch();

({
    home: initHome,
    skills: initSkills,
    projects: initProjects,
    contact: initContact,
})[document.body.dataset.page]?.();
