document.addEventListener("DOMContentLoaded", () => {
    // Éléments pour l'authentification
    const zoneAuthentification = document.getElementById("zone-authentification");
    const boutonFermerModal = document.getElementById("fermer-modal");
    const boutonConnexion = document.getElementById("bouton-connexion");
    const boutonCreerCompte = document.getElementById("bouton-creer-compte");
    const formulaireConnexion = document.getElementById("formulaire-connexion");
    const formulaireInscription = document.getElementById("formulaire-inscription");
    const lienVersInscription = document.getElementById("lien-vers-inscription");
    const lienVersConnexion = document.getElementById("lien-vers-connexion");

    // Éléments pour le menu de déconnexion
    const boutonAfficherZoneDeconnexion = document.getElementById("bouton-afficher-modal-deconnexion");
    const zoneDeconnexion = document.getElementById("zone-deconnexion");
    const boutonDeconnexion = document.getElementById("bouton-deconnexion");
    const boutonChangerCompte = document.getElementById("bouton-changer-compte");

    /**
     * Ouvre la fenêtre modale d'authentification.
     * @param {string} typeFormulaire
     */
    function ouvrirZoneAuthentification(typeFormulaire = "connexion") {
        zoneAuthentification.classList.remove("hidden");
        zoneAuthentification.classList.add("flex");
        if (typeFormulaire === "connexion") {
            formulaireConnexion.classList.remove("hidden");
            formulaireInscription.classList.add("hidden");
        } else {
            formulaireInscription.classList.remove("hidden");
            formulaireConnexion.classList.add("hidden");
        }
    }
    function fermerZoneAuthentification() {
        zoneAuthentification.classList.add("hidden");
        zoneAuthentification.classList.remove("flex");
    }
    function ouvrirZoneDeconnexion() {
        if (zoneDeconnexion) {
            zoneDeconnexion.classList.remove("hidden");
        }
    }
    function fermerZoneDeconnexion() {
        if (zoneDeconnexion) {
            zoneDeconnexion.classList.add("hidden");
        }
    }

    // Gestion des événements pour l'authentification
    if (boutonConnexion) {
        boutonConnexion.addEventListener("click", (e) => {
            e.preventDefault();
            ouvrirZoneAuthentification("connexion");
        });
    }

    if (boutonCreerCompte) {
        boutonCreerCompte.addEventListener("click", (e) => {
            e.preventDefault();
            ouvrirZoneAuthentification("inscription");
        });
    }

    if (boutonFermerModal) {
        boutonFermerModal.addEventListener("click", fermerZoneAuthentification);
    }

    // Fermeture de la popup si on clique en dehors
    zoneAuthentification.addEventListener('click', (e) => {
        if (e.target === zoneAuthentification) {
            fermerZoneAuthentification();
        }
    });

    if (lienVersInscription) {
        lienVersInscription.addEventListener("click", (e) => {
            e.preventDefault();
            ouvrirZoneAuthentification("inscription");
        });
    }

    if (lienVersConnexion) {
        lienVersConnexion.addEventListener("click", (e) => {
            e.preventDefault();
            ouvrirZoneAuthentification("connexion");
        });
    }

    // Gestion des événements pour le menu de déconnexion
    if (boutonAfficherZoneDeconnexion) {
        boutonAfficherZoneDeconnexion.addEventListener('click', (e) => {
            e.stopPropagation();
            if (zoneDeconnexion) {
                zoneDeconnexion.classList.toggle("hidden");
            }
        });
    }

    // Fermeture du menu de déconnexion si on clique en dehors
    document.addEventListener("click", (e) => {
        if (zoneDeconnexion && !zoneDeconnexion.contains(e.target) && boutonAfficherZoneDeconnexion && !boutonAfficherZoneDeconnexion.contains(e.target)) {
            fermerZoneDeconnexion();
        }
    });

    // Déconnexion de l'utilisateur
    if (boutonDeconnexion) {
        boutonDeconnexion.addEventListener("click", () => {
            localStorage.removeItem("utilisateurConnecte");
            fermerZoneDeconnexion();
            window.location.reload();
        });
    }

    // Connexion avec le formulaire
    if (formulaireConnexion) {
        formulaireConnexion.addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = document.getElementById("email-connexion").value.trim();
            const motDePasse = document.getElementById("mot-de-passe-connexion").value.trim();

            try {
                const reponse = await fetch("http://localhost:3000/users");
                const utilisateurs = await reponse.json();
                const utilisateur = utilisateurs.find((u) => u.email === email && u.password === motDePasse);
                if (utilisateur) {
                    localStorage.setItem("utilisateurConnecte", JSON.stringify(utilisateur));
                    fermerZoneAuthentification();
                    window.verifierUtilisateurConnecte();
                } else {
                    alert("Email ou mot de passe incorrect.");
                }
            } catch (erreur) {
                console.error(erreur);
                alert("Erreur de connexion. Vérifiez que JSON Server est bien lancé.");
            }
        });
    }

    // Inscription avec le formulaire
    if (formulaireInscription) {
        formulaireInscription.addEventListener("submit", async (e) => {
            e.preventDefault();
            const nom = document.getElementById("nom-inscription").value.trim();
            const email = document.getElementById("email-inscription").value.trim();
            const motDePasse = document.getElementById("mot-de-passe-inscription").value.trim();

            if (!nom || !email || !motDePasse) {
                alert("Tous les champs sont obligatoires.");
                return;
            }

            try {
                const reponse = await fetch("http://localhost:3000/users");
                const utilisateurs = await reponse.json();
                const existe = utilisateurs.some((u) => u.email === email);
                if (existe) {
                    alert("Cet email est déjà utilisé.");
                    return;
                }

                const nouvelUtilisateur = {
                    name: nom,
                    username: nom.split(" ")[0].toLowerCase(),
                    email,
                    password: motDePasse,
                    profilePicture: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Profile_icon.svg",
                };

                const reponsePost = await fetch("http://localhost:3000/users", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(nouvelUtilisateur),
                });
                const utilisateurCree = await reponsePost.json();
                localStorage.setItem("utilisateurConnecte", JSON.stringify(utilisateurCree));
                fermerZoneAuthentification();
                window.verifierUtilisateurConnecte();
            } catch (erreur) {
                console.error(erreur);
                alert("Erreur lors de la création du compte.");
            }
        });
    }
});