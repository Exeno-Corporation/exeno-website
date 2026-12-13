const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.site-nav');

menuButton.hidden = false;

function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
    menuButton.textContent = open ? 'Close' : 'Menu';
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});

const form = document.querySelector('#contact-form');

if (form) {
    const status = document.querySelector('#form-status');
    const submit = form.querySelector('button[type="submit"]');
    const interest = form.elements.namedItem('role');

    function applyInterest() {
        if (new URLSearchParams(location.search).get('interest') === 'pilot') {
            interest.value = 'Pilot partnership';
        }
    }

    applyInterest();

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (submit.disabled) return;

        submit.disabled = true;
        status.textContent = 'Sending your inquiry…';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                const result = await response.json().catch(() => ({}));
                status.textContent = result.errors?.map(({ message }) => message).join(' ')
                    || 'Your inquiry could not be sent. Please try again.';
                return;
            }

            form.reset();
            applyInterest();
            status.textContent = 'Your inquiry was sent.';
        } catch {
            status.textContent = 'Could not connect. Please try again.';
        } finally {
            submit.disabled = false;
        }
    });
}

document.addEventListener('click', (event) => {
    if (!menuButton.contains(event.target)) setMenuOpen(false);
});

document.querySelectorAll('.gallery').forEach((gallery) => {
    const views = gallery.querySelectorAll('[data-caption]');
    const caption = gallery.querySelector('figcaption span');
    let current = 0;

    gallery.querySelectorAll('button').forEach((button, index) => {
        button.hidden = false;
        button.addEventListener('click', () => {
            views[current].hidden = true;
            current = (current + (index ? 1 : -1) + views.length) % views.length;
            views[current].hidden = false;
            caption.querySelector('b').textContent = String(current + 1).padStart(2, '0');
            caption.lastChild.textContent = ' ' + views[current].dataset.caption;
        });
    });
});

const drawing = document.querySelector('.drawing');

if (drawing) {
    const buttons = drawing.querySelectorAll('button');
    const views = drawing.querySelectorAll('img, svg');
    buttons.forEach((button, index) => {
        button.hidden = false;
        button.addEventListener('click', () => {
            buttons.forEach((item, i) => {
                item.setAttribute('aria-pressed', String(i === index));
                views[i].toggleAttribute('hidden', i !== index);
            });
        });
    });
}
