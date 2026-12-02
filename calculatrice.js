// ===== ÉLÉMENTS DE LA PAGE =====
const ecran = document.getElementById("ecran");
const touches = document.getElementById("touches");

// ===== MÉMOIRE DE LA CALCULATRICE =====
let valeurActuelle = "0";     // le nombre affiché
let valeurPrecedente = null;  // le premier nombre (avant + − × ÷)
let operateur = null;         // l'opération choisie
let nouvelleSaisie = false;   // vrai = le prochain chiffre remplace l'écran

// ===== AFFICHAGE =====
function afficher() {
    ecran.textContent = valeurActuelle.replace(".", ",");
}

// ===== SAISIE =====
function ajouterChiffre(chiffre) {
    if (nouvelleSaisie || valeurActuelle === "0") {
        valeurActuelle = chiffre;
        nouvelleSaisie = false;
    } else {
        valeurActuelle += chiffre;
    }
}

function ajouterPoint() {
    if (nouvelleSaisie) {
        valeurActuelle = "0.";
        nouvelleSaisie = false;
        return;
    }
    if (!valeurActuelle.includes(".")) {
        valeurActuelle += ".";
    }
}

function supprimer() {
    if (nouvelleSaisie) return;
    valeurActuelle = valeurActuelle.slice(0, -1);
    if (valeurActuelle === "" || valeurActuelle === "-") {
        valeurActuelle = "0";
    }
}

function effacer() {
    valeurActuelle = "0";
    valeurPrecedente = null;
    operateur = null;
    nouvelleSaisie = false;
}

// ===== CALCUL =====
function calculer(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b === 0 ? null : a / b; // division par 0 interdite
    return b;
}

// Fait le calcul en cours. Retourne false s'il y a une erreur.
function faireCalcul() {
    const resultat = calculer(valeurPrecedente, parseFloat(valeurActuelle), operateur);

    if (resultat === null) {
        valeurActuelle = "Erreur";
        valeurPrecedente = null;
        operateur = null;
        nouvelleSaisie = true;
        return false;
    }

    // on arrondit pour éviter 0.1 + 0.2 = 0.30000000000000004
    valeurActuelle = String(Math.round(resultat * 1e10) / 1e10);
    return true;
}

function choisirOperateur(op) {
    if (valeurActuelle === "Erreur") return;

    // si une opération est déjà en attente (ex : 2 + 3 +), on la calcule d'abord
    if (operateur !== null && !nouvelleSaisie) {
        if (!faireCalcul()) return;
    }

    valeurPrecedente = parseFloat(valeurActuelle);
    operateur = op;
    nouvelleSaisie = true;
}

function egal() {
    if (operateur === null) return;

    if (faireCalcul()) {
        operateur = null;
        valeurPrecedente = null;
        nouvelleSaisie = true;
    }
}

// ===== CLICS SUR LES BOUTONS =====
touches.addEventListener("click", function(event) {
    const bouton = event.target.closest("button");
    if (!bouton) return;

    if (bouton.dataset.chiffre !== undefined) {
        ajouterChiffre(bouton.dataset.chiffre);
    } else if (bouton.dataset.operateur) {
        choisirOperateur(bouton.dataset.operateur);
    } else if (bouton.dataset.action === "point") {
        ajouterPoint();
    } else if (bouton.dataset.action === "supprimer") {
        supprimer();
    } else if (bouton.dataset.action === "effacer") {
        effacer();
    } else if (bouton.dataset.action === "egal") {
        egal();
    }

    afficher();
});
