window.verifierUtilisateurConnecte = function () {
    const contenuAccueil = document.getElementById("contenu-accueil");
    const contenuTimeline = document.getElementById("contenu-timeline");
    const piedDePageAccueil = document.getElementById("pied-de-page-accueil");
    const nomUtilisateurDeconnexion = document.getElementById("nom-utilisateur-deconnexion");
    const avatarDeconnexion = document.getElementById("avatar-deconnexion");
    const avatarFormulaireTweet = document.getElementById("avatar-formulaire-tweet");

    const utilisateurConnecte = JSON.parse(localStorage.getItem("utilisateurConnecte"));

    if (utilisateurConnecte) {
        if (nomUtilisateurDeconnexion) nomUtilisateurDeconnexion.textContent = utilisateurConnecte.name;
        if (avatarDeconnexion && utilisateurConnecte.profilePicture) avatarDeconnexion.src = utilisateurConnecte.profilePicture;
        if (avatarFormulaireTweet && utilisateurConnecte.profilePicture) avatarFormulaireTweet.src = utilisateurConnecte.profilePicture;

        contenuAccueil.classList.add("hidden");
        contenuTimeline.classList.remove("hidden");
        if (piedDePageAccueil) piedDePageAccueil.classList.add("hidden");
    } else {
        contenuAccueil.classList.remove("hidden");
        contenuTimeline.classList.add("hidden");
        if (piedDePageAccueil) piedDePageAccueil.classList.remove("hidden");
    }
};

document.addEventListener("DOMContentLoaded", () => {
    window.verifierUtilisateurConnecte();

    const styleElement = document.createElement('style');
    styleElement.textContent = `
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    `;
    document.head.appendChild(styleElement);

    const listeTweets = document.getElementById('liste-tweets');
    if (listeTweets) {
        listeTweets.classList.add('no-scrollbar');
    }
});