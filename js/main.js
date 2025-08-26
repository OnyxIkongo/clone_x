window.verifierUtilisateurConnecte = function () {
    const contenuAccueil = document.getElementById("contenu-accueil");
    const contenuTimeline = document.getElementById("contenu-timeline");
    const piedDePageAccueil = document.getElementById("pied-de-page-accueil");
    const nomUtilisateurDeconnexion = document.getElementById("nom-utilisateur-deconnexion");
    const avatarDeconnexion = document.getElementById("avatar-deconnexion");
    const avatarFormulaireTweet = document.getElementById("avatar-formulaire-tweet");

    const utilisateurConnecte = JSON.parse(localStorage.getItem("utilisateurConnecte"));
    if (utilisateurConnecte) {
        if (nomUtilisateurDeconnexion) nomUtilisateurDeconnexion.textContent = utilisateurConnecte.username;
        if (avatarDeconnexion) avatarDeconnexion.src = utilisateurConnecte.profilePicture;
        if (avatarFormulaireTweet) avatarFormulaireTweet.src = utilisateurConnecte.profilePicture;

        contenuAccueil.classList.add("hidden");
        contenuTimeline.classList.remove("hidden");
        contenuTimeline.classList.add("flex");
        if (piedDePageAccueil) piedDePageAccueil.classList.add("hidden");
    } else {
        contenuAccueil.classList.remove("hidden");
        contenuTimeline.classList.add("hidden");
        contenuTimeline.classList.remove("flex");
        if (piedDePageAccueil) piedDePageAccueil.classList.remove("hidden");
    }
};

document.addEventListener("DOMContentLoaded", () => {
    window.verifierUtilisateurConnecte();
});