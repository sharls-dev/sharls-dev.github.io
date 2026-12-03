'use strict';

const anneeEl = document.getElementById('annee');
if (anneeEl) {
    anneeEl.textContent = String(new Date().getFullYear());
}

const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

const typingEl = document.getElementById('typing-code');
const replayBtn = document.getElementById('replay-btn');

const codeSample = `const sharlDev = {
  auteur: "Charles Kouassi",
  niveau: "1re année Info",
  outil: "Acode sur téléphone",
  securite: "XSS & Validation OK"
};

function lancerProjet() {
  return "Prêt pour le web !";
}`;

let typingInterval = null;

function playTypingAnimation() {
    if (!typingEl) return;
    clearInterval(typingInterval);
    typingEl.textContent = '';
    let index = 0;

    typingInterval = setInterval(() => {
        typingEl.textContent += codeSample.charAt(index);
        index += 1;
        if (index >= codeSample.length) {
            clearInterval(typingInterval);
        }
    }, 24);
}

playTypingAnimation();
if (replayBtn) {
    replayBtn.addEventListener('click', playTypingAnimation);
}

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
} else {
    revealElements.forEach((el) => el.classList.add('visible'));
}

const contactForm = document.getElementById('contact-form');
const formResult = document.getElementById('form-result');
let lastSubmitTime = 0;

function showFormMessage(text, type) {
    if (!formResult) return;
    formResult.className = `form-result ${type}`;
    formResult.textContent = text;
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return regex.test(email);
}

function containsSuspiciousTags(text) {
    return /<[^>]*script|javascript:|on\w+=/i.test(text);
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const honeypot = document.getElementById('website');
        if (honeypot && honeypot.value.trim() !== '') {
            return;
        }

        const now = Date.now();
        if (now - lastSubmitTime < 5000) {
            showFormMessage('Patiente quelques secondes avant de renvoyer un message.', 'error');
            return;
        }

        const nom = document.getElementById('nom').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (nom.length < 2) {
            showFormMessage('Merci d’indiquer un nom valide (au moins 2 caractères).', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage('Adresse email invalide. Exemple : nom@domaine.com', 'error');
            return;
        }

        if (message.length < 10) {
            showFormMessage('Votre message est trop court (10 caractères minimum).', 'error');
            return;
        }

        if (containsSuspiciousTags(nom) || containsSuspiciousTags(message)) {
            showFormMessage('Caractères non autorisés détectés dans le formulaire.', 'error');
            return;
        }

        lastSubmitTime = now;
        showFormMessage(`Merci ${nom} ! Votre message a bien été validé et préparé pour sharlDev.`, 'success');
        contactForm.reset();
    });
}