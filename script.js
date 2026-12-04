const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
const navigationLinks = [...document.querySelectorAll('.nav-links a')];
const pageSections = [...document.querySelectorAll('main section[id]')];

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    if (themeToggle) {
        themeToggle.textContent = isLight ? '🌙 Dark mode' : '☀️ Light mode';
        themeToggle.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);
        themeToggle.setAttribute('aria-pressed', String(isLight));
    }
};
applyTheme(savedTheme === 'light' ? 'light' : 'dark');
themeToggle?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', nextTheme);
    applyTheme(nextTheme);
});
const yearLabel = document.querySelector('#current-year');
if (yearLabel) {
    yearLabel.textContent = new Date().getFullYear();
}

// Mobile navigation menu.
if (menuToggle && navigation) {
    const setMenuOpen = (isOpen) => {
        navigation.classList.toggle('is-open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
    });

    navigationLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMenuOpen(false);
        }
    });
}

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navigationLinks.forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
        link.setAttribute('aria-current', 'page');
    } else {
        link.removeAttribute('aria-current');
    }
});

const galleryImages = document.querySelectorAll(
    '.project-image img, .design-card img, .photography-image img'
);

if (galleryImages.length && 'HTMLDialogElement' in window) {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'image-lightbox';

    const closeButton = document.createElement('button');
    closeButton.className = 'lightbox-close';
    closeButton.type = 'button';
    closeButton.textContent = 'Close';
    closeButton.setAttribute('aria-label', 'Close image preview');

    const preview = document.createElement('img');
    preview.alt = '';

    const caption = document.createElement('p');
    caption.className = 'lightbox-caption';

    lightbox.append(closeButton, preview, caption);
    document.body.append(lightbox);

    let activeImage = null;

    const openImage = (image) => {
        activeImage = image;
        preview.src = image.currentSrc || image.src;
        preview.alt = image.alt;
        caption.textContent = image.alt;
        lightbox.showModal();
    };

    galleryImages.forEach((image) => {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', `View larger image: ${image.alt}`);

        image.addEventListener('click', () => openImage(image));

        image.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openImage(image);
            }
        });
    });

    closeButton.addEventListener('click', () => lightbox.close());

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

    lightbox.addEventListener('close', () => {
        activeImage?.focus();
    });
}

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const nameInput = contactForm.elements.namedItem('name');
    const emailInput = contactForm.elements.namedItem('email');
    const subjectInput = contactForm.elements.namedItem('subject');
    const messageInput = contactForm.elements.namedItem('message');

    const formStatus = document.createElement('p');
    formStatus.className = 'form-status';
    formStatus.setAttribute('role', 'status');
    formStatus.setAttribute('aria-live', 'polite');
    contactForm.append(formStatus);

    const fields = [
        nameInput,
        emailInput,
        subjectInput,
        messageInput
    ];

    const clearError = (input) => {
        input.setCustomValidity('');
        input.removeAttribute('aria-invalid');
    };

    fields.forEach((input) => {
        input.addEventListener('input', () => clearError(input));
    });

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        formStatus.textContent = '';

        fields.forEach(clearError);

        // Reject fields containing only spaces.
        const emptyField = fields.find((input) => !input.value.trim());

        if (emptyField) {
            emptyField.setCustomValidity('Please fill out this field.');
            emptyField.setAttribute('aria-invalid', 'true');
            emptyField.reportValidity();
            return;
        }

        if (!emailInput.validity.valid) {
            emailInput.setCustomValidity(
                'Enter a valid email address so Mesfin can reply.'
            );
            emailInput.setAttribute('aria-invalid', 'true');
            emailInput.reportValidity();
            return;
        }

        const subject = encodeURIComponent(subjectInput.value.trim());
        const body = encodeURIComponent(
            `Name: ${nameInput.value.trim()}\n` +
            `Reply email: ${emailInput.value.trim()}\n\n` +
            messageInput.value.trim()
        );

        formStatus.textContent =
            'Your email app will open with this message ready to send.';

        window.location.href =
            `mailto:mesfinkaleb792@gmail.com?subject=${subject}&body=${body}`;
    });
}



