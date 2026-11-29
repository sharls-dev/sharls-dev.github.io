// ===== MENU SUR TÉLÉPHONE =====
const boutonMenu = document.getElementById("menu-btn");
const liensMenu = document.getElementById("nav-links");

boutonMenu.addEventListener("click", function () {
    const ouvert = liensMenu.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", ouvert);
    boutonMenu.textContent = ouvert ? "Fermer" : "Menu";
});

// Ferme le menu quand on clique sur un lien
liensMenu.querySelectorAll("a").forEach(function (lien) {
    lien.addEventListener("click", function () {
        liensMenu.classList.remove("ouvert");
        boutonMenu.setAttribute("aria-expanded", "false");
        boutonMenu.textContent = "Menu";
    });
});

// ===== ANNÉE AUTOMATIQUE =====
document.getElementById("annee").textContent = new Date().getFullYear();

// ===== CODE QUI S'ÉCRIT DANS LE TÉLÉPHONE =====
const texteCode = [
    'const nom = "Charles";',
    'let niveau = 1;',
    '',
    'function apprendre() {',
    '  niveau++;',
    '  console.log("Je progresse !");',
    '}',
    '',
    'apprendre();'
].join("\n");

const zoneCode = document.getElementById("code");

// Ajoute des couleurs aux mots-clés et aux textes entre guillemets
function colorer(texte) {
    return texte
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/("[^"]*")/g, '<span class="s">$1</span>')
        .replace(/\b(const|let|function)\b/g, '<span class="k">$1</span>');
}

const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduireMouvement) {
    zoneCode.innerHTML = colorer(texteCode);
} else {
    let position = 0;
    const minuteur = setInterval(function () {
        position++;
        zoneCode.innerHTML = colorer(texteCode.slice(0, position));
        if (position >= texteCode.length) {
            clearInterval(minuteur);
        }
    }, 60);
}

// ===== FORMULAIRE DE CONTACT =====
const formulaire = document.getElementById("contact-form");
const resultat = document.getElementById("form-result");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || message === "") {
        resultat.textContent = "Remplis tous les champs avant d'envoyer.";
        return;
    }

    const destinataire = "charleskouassi160@gmail.com";
    const sujet = encodeURIComponent("Message depuis ton portfolio");
    const corps = encodeURIComponent(
        "Nom : " + nom + "\nEmail : " + email + "\n\n" + message
    );

    resultat.textContent = "Ouverture de ton application mail...";
    window.location.href = "mailto:" + destinataire + "?subject=" + sujet + "&body=" + corps;
});