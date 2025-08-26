document.addEventListener("DOMContentLoaded", () => {
    // Éléments du formulaire de nouveau tweet
    const formulaireNouveauTweet = document.getElementById("formulaire-nouveau-tweet");
    const entreeTweet = document.getElementById("entree-tweet");
    const soumettreTweet = document.getElementById("soumettre-tweet");
    const listeTweets = document.getElementById("liste-tweets");
    const entreeFichier = document.getElementById("entree-fichier");
    const avatarFormulaireTweet = document.getElementById("avatar-formulaire-tweet");
    const AVATAR_DEFAUT = "https://upload.wikimedia.org/wikipedia/commons/a/ac/Profile_icon.svg";

    // Fonction pour mettre à jour l'état du bouton "Poster"
    function mettreAJourEtatBouton() {
        const aDuTexte = entreeTweet && entreeTweet.value.trim().length > 0;
        const aUnFichier = entreeFichier && entreeFichier.files.length > 0;
        if (soumettreTweet) {
            soumettreTweet.disabled = !(aDuTexte || aUnFichier);
            if (aDuTexte || aUnFichier) {
                soumettreTweet.classList.remove("opacity-50", "cursor-not-allowed");
            } else {
                soumettreTweet.classList.add("opacity-50", "cursor-not-allowed");
            }
        }
    }

    if (entreeTweet) {
        entreeTweet.addEventListener("input", mettreAJourEtatBouton);
    }
    if (entreeFichier) {
        entreeFichier.addEventListener("change", mettreAJourEtatBouton);
    }

    // Fonction pour créer un élément de tweet unique
    function creerElementTweet(tweet, carteUtilisateurs, utilisateurConnecte) {
        const elementTweet = document.createElement("div");
        elementTweet.className = "border-b border-gray-200 p-4 relative";
        elementTweet.dataset.tweetId = tweet.id;

        const utilisateur = carteUtilisateurs.get(tweet.userId);
        const avatarUtilisateur = utilisateur?.profilePicture || AVATAR_DEFAUT;
        const nomUtilisateur = utilisateur?.name || "Utilisateur Inconnu";
        const pseudoUtilisateur = utilisateur?.username || "inconnu";
        const idTweet = tweet.id;

        let mediaHTML = '';
        if (tweet.mediaUrl) {
            mediaHTML = tweet.mediaUrl.startsWith('data:image') ?
                `<img src="${tweet.mediaUrl}" alt="Image du tweet" class="mt-2 rounded-lg max-h-96 w-full object-cover">` :
                `<video src="${tweet.mediaUrl}" controls class="mt-2 rounded-lg max-h-96 w-full object-cover"></video>`;
        }

        const likes = Array.isArray(tweet.likes) ? tweet.likes : [];
        const comments = Array.isArray(tweet.comments) ? tweet.comments : [];
        
        const estAime = utilisateurConnecte && likes.includes(utilisateurConnecte.id);
        const couleurJaime = estAime ? 'text-red-500' : 'text-gray-500';
        const nombreLikes = likes.length;
        const nombreCommentaires = comments.length;

        elementTweet.innerHTML = `
        <div class="flex items-start">
            <img src="${avatarUtilisateur}" alt="Avatar de ${nomUtilisateur}" class="w-10 h-10 rounded-full mr-4">
            <div class="flex-1">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <span class="font-bold">${nomUtilisateur}</span>
                        <span class="text-gray-500 ml-2">@${pseudoUtilisateur}</span>
                    </div>
                    <div class="relative">
                        <button class="bouton-options-tweet text-gray-500 p-2 rounded-full hover:bg-gray-200">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                            </svg>
                        </button>
                        <div class="menu-options absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg hidden z-10">
                            <button class="bouton-supprimer-tweet block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-tweet-id="${idTweet}">Supprimer</button>
                            <button class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Bloquer</button>
                            <button class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Masquer</button>
                            <button class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Suivre</button>
                        </div>
                    </div>
                </div>
                <p class="mt-2 text-gray-800">${tweet.content}</p>
                ${mediaHTML}
                <div class="flex items-center mt-4 text-gray-500 w-full justify-between space-x-2">
                    <button class="bouton-commentaire flex items-center space-x-1" data-tweet-id="${idTweet}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 256 256" fill="currentColor"><path d="M132,24A100.11,100.11,0,0,0,32,124v84a16,16,0,0,0,16,16h84a100,100,0,0,0,0-200Zm0,184H48V124a84,84,0,1,1,84,84Z"></path></svg>
                        <span class="nombre-commentaires">${nombreCommentaires}</span>
                    </button>
                    <button class="bouton-retweet flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,221.66l-24,24a8,8,0,0,1-11.32-11.32L180.69,224H80a24,24,0,0,1-24-24V104a8,8,0,0,1,16,0v96a8,8,0,0,0,8,8H180.69l-10.35-10.34a8,8,0,0,1,11.32-11.32l24,24A8,8,0,0,1,205.66,221.66ZM80,72a8,8,0,0,0,5.66-13.66L75.31,48H176a8,8,0,0,1,8,8v96a8,8,0,0,0,16,0V56a24,24,0,0,0-24-24H75.31L85.66,21.66A8,8,0,1,0,74.34,10.34l-24,24a8,8,0,0,0,0,11.32l24,24A8,8,0,0,0,80,72Z"></path></svg>
                    </button>
                    <button class="bouton-jaime flex items-center space-x-1 ${couleurJaime}" data-tweet-id="${idTweet}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 256 256" fill="currentColor"><path d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"></path></svg>
                        <span class="nombre-jaime">${nombreLikes}</span>
                    </button>
                    <button class="bouton-partage flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 256 256" fill="currentColor"><path d="M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"></path></svg>
                        <span>${tweet.shares || 0}</span>
                    </button>
                </div>
                <div class="section-commentaires mt-4 hidden" data-tweet-id="${idTweet}">
                    <div class="liste-commentaires"></div>
                    <div class="flex mt-2">
                        <img src="${utilisateurConnecte?.profilePicture || AVATAR_DEFAUT}" alt="Votre avatar" class="w-8 h-8 rounded-full mr-2">
                        <input type="text" placeholder="Postez votre commentaire..." class="entree-commentaire flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <button class="bouton-publier-commentaire ml-2 bg-blue-500 text-white rounded-full px-4 py-2">Commenter</button>
                    </div>
                </div>
            </div>
        </div>`;

        const listeCommentaires = elementTweet.querySelector('.liste-commentaires');
        comments.forEach((commentaire, index) => {
            const utilisateurCommentaire = carteUtilisateurs.get(commentaire.userId);
            const elementCommentaire = document.createElement('div');
            elementCommentaire.className = 'flex items-start justify-between mt-2 p-2 bg-gray-100 rounded-lg';
            elementCommentaire.innerHTML = `
                <div class="flex items-start">
                    <img src="${utilisateurCommentaire?.profilePicture || AVATAR_DEFAUT}" alt="Avatar" class="w-6 h-6 rounded-full mr-2">
                    <div>
                        <span class="font-bold text-sm">${utilisateurCommentaire?.name || 'Inconnu'}</span>
                        <p class="text-sm">${commentaire.text}</p>
                    </div>
                </div>
                ${(utilisateurConnecte && utilisateurConnecte.id === commentaire.userId) ? `
                <button class="bouton-supprimer-commentaire text-gray-500 hover:text-red-500 p-1" data-tweet-id="${idTweet}" data-comment-index="${index}">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clip-rule="evenodd" />
                    </svg>
                </button>` : ''}
            `;
            listeCommentaires.appendChild(elementCommentaire);
        });

        return elementTweet;
    }

    // Fonction principale pour afficher les tweets
    async function afficherTweets() {
        if (!listeTweets) {
            console.error("L'élément #liste-tweets est introuvable.");
            return;
        }

        try {
            const reponse = await fetch("http://localhost:3000/tweets?_sort=timestamp&_order=desc");
            
            if (!reponse.ok) {
                listeTweets.innerHTML = "<p>Impossible de charger les tweets. Assurez-vous que JSON Server est en cours d'exécution et que le chemin est correct.</p>";
                return;
            }

            const tweets = await reponse.json();

            const reponseUtilisateurs = await fetch("http://localhost:3000/users");
            const utilisateurs = await reponseUtilisateurs.json();
            const carteUtilisateurs = new Map(utilisateurs.map(utilisateur => [utilisateur.id, utilisateur]));

            const utilisateurConnecte = JSON.parse(localStorage.getItem("utilisateurConnecte"));
            if (avatarFormulaireTweet && utilisateurConnecte && utilisateurConnecte.profilePicture) {
                avatarFormulaireTweet.src = utilisateurConnecte.profilePicture;
            } else if (avatarFormulaireTweet) {
                avatarFormulaireTweet.src = AVATAR_DEFAUT;
            }

            listeTweets.innerHTML = '';
            
            tweets.forEach(tweet => {
                const elementTweet = creerElementTweet(tweet, carteUtilisateurs, utilisateurConnecte);
                listeTweets.appendChild(elementTweet); 
            });
        } catch (erreur) {
            console.error("Erreur de chargement des tweets:", erreur);
            listeTweets.innerHTML = "<p>Une erreur s'est produite lors du chargement des tweets. Veuillez vérifier la console pour plus de détails.</p>";
        }
    }

    // Gérer l'envoi de nouveaux tweets
    if (formulaireNouveauTweet) {
        formulaireNouveauTweet.addEventListener('submit', async (e) => {
            e.preventDefault();
            const entreeTweetValue = entreeTweet.value.trim();
            const entreeFichierFile = entreeFichier.files[0];
            const utilisateurConnecte = JSON.parse(localStorage.getItem("utilisateurConnecte"));

            if (!utilisateurConnecte) {
                alert("Vous devez être connecté pour poster un tweet.");
                return;
            }

            let mediaUrl = '';
            if (entreeFichierFile) {
                mediaUrl = await new Promise(resolve => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.readAsDataURL(entreeFichierFile);
                });
            }

            const nouveauTweet = {
                userId: utilisateurConnecte.id,
                content: entreeTweetValue,
                timestamp: new Date().toISOString(),
                mediaUrl: mediaUrl,
                likes: [],
                comments: []
            };

            const response = await fetch("http://localhost:3000/tweets", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nouveauTweet),
            });
            
            const tweetPoste = await response.json();

            const reponseUtilisateurs = await fetch("http://localhost:3000/users");
            const utilisateurs = await reponseUtilisateurs.json();
            const carteUtilisateurs = new Map(utilisateurs.map(utilisateur => [utilisateur.id, utilisateur]));
            
            const elementTweet = creerElementTweet(tweetPoste, carteUtilisateurs, utilisateurConnecte);
            if (listeTweets) {
                listeTweets.prepend(elementTweet);
            }

            entreeTweet.value = "";
            entreeFichier.value = "";
            mettreAJourEtatBouton();
        });
    }

    // Délégation d'événements pour les boutons de tweet
    document.body.addEventListener('click', async (e) => {
        const likeButton = e.target.closest('.bouton-jaime');
        const commentButton = e.target.closest('.bouton-commentaire');
        const publishCommentButton = e.target.closest('.bouton-publier-commentaire');
        const deleteCommentButton = e.target.closest('.bouton-supprimer-commentaire');
        const deleteTweetButton = e.target.closest('.bouton-supprimer-tweet');
        const optionsButton = e.target.closest('.bouton-options-tweet');
        
        // Gérer les likes
        if (likeButton) {
            e.stopPropagation();
            const tweetId = likeButton.dataset.tweetId;
            const user = JSON.parse(localStorage.getItem("utilisateurConnecte"));
            if (!user) {
                alert("Vous devez être connecté pour aimer un tweet.");
                return;
            }

            try {
                const res = await fetch(`http://localhost:3000/tweets/${tweetId}`);
                const tweet = await res.json();
                let newLikes = Array.isArray(tweet.likes) ? [...tweet.likes] : [];
                const userId = user.id;
                const index = newLikes.indexOf(userId);
                const nombreLikesSpan = likeButton.querySelector('.nombre-jaime');
                
                if (index === -1) {
                    newLikes.push(userId);
                    likeButton.classList.remove('text-gray-500');
                    likeButton.classList.add('text-red-500');
                } else {
                    newLikes.splice(index, 1);
                    likeButton.classList.remove('text-red-500');
                    likeButton.classList.add('text-gray-500');
                }

                await fetch(`http://localhost:3000/tweets/${tweetId}`, {
                    method: 'PATCH',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ likes: newLikes }),
                });

                if (nombreLikesSpan) {
                    nombreLikesSpan.textContent = newLikes.length;
                }
            } catch (error) {
                console.error("Erreur lors de la mise à jour du like:", error);
            }
        }
        // Gérer l'ouverture des commentaires
        else if (commentButton) {
            e.stopPropagation();
            const tweetId = commentButton.dataset.tweetId;
            const sectionCommentaires = document.querySelector(`.section-commentaires[data-tweet-id="${tweetId}"]`);
            if (sectionCommentaires) {
                sectionCommentaires.classList.toggle('hidden');
            }
        }
        // Gérer la soumission de commentaires
        else if (publishCommentButton) {
            e.stopPropagation();
            const sectionCommentaires = publishCommentButton.closest('.section-commentaires');
            const tweetId = sectionCommentaires.dataset.tweetId;
            const entreeCommentaire = sectionCommentaires.querySelector('.entree-commentaire');
            const texteCommentaire = entreeCommentaire.value.trim();

            if (texteCommentaire === "") return;

            const user = JSON.parse(localStorage.getItem("utilisateurConnecte"));
            if (!user) {
                alert("Vous devez être connecté pour commenter.");
                return;
            }

            try {
                const reponseTweet = await fetch(`http://localhost:3000/tweets/${tweetId}`);
                const tweet = await reponseTweet.json();
                const nouveauCommentaire = {
                    userId: user.id,
                    text: texteCommentaire,
                    timestamp: new Date().toISOString()
                };
                tweet.comments = Array.isArray(tweet.comments) ? tweet.comments : [];
                tweet.comments.push(nouveauCommentaire);

                await fetch(`http://localhost:3000/tweets/${tweetId}`, {
                    method: 'PATCH',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ comments: tweet.comments }),
                });
                
                // Re-afficher les tweets pour mettre à jour l'interface
                afficherTweets();
            } catch (error) {
                console.error("Erreur lors de la publication du commentaire:", error);
            }
        }
        // Gérer la suppression de commentaires
        else if (deleteCommentButton) {
            const tweetId = deleteCommentButton.dataset.tweetId;
            const commentIndex = parseInt(deleteCommentButton.dataset.commentIndex);
            const reponseTweet = await fetch(`http://localhost:3000/tweets/${tweetId}`);
            const tweet = await reponseTweet.json();
            tweet.comments.splice(commentIndex, 1);
        
            await fetch(`http://localhost:3000/tweets/${tweetId}`, {
                method: 'PATCH',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ comments: tweet.comments }),
            });
        
            deleteCommentButton.closest('.p-2').remove();
        
            const nombreCommentairesSpan = document.querySelector(`.bouton-commentaire[data-tweet-id="${tweetId}"] .nombre-commentaires`);
            if (nombreCommentairesSpan) {
                nombreCommentairesSpan.textContent = tweet.comments.length;
            }
        }
        // Gérer la suppression de tweets
        else if (deleteTweetButton) {
            const tweetId = deleteTweetButton.dataset.tweetId;
            await fetch(`http://localhost:3000/tweets/${tweetId}`, {
                method: 'DELETE'
            });
            deleteTweetButton.closest('.p-4').remove();
        }
        // Gérer les menus d'options
        else if (optionsButton) {
            const menu = optionsButton.closest('.relative').querySelector('.menu-options');
            if (menu) {
                document.querySelectorAll('.menu-options').forEach(m => {
                    if (m !== menu) m.classList.add('hidden');
                });
                menu.classList.toggle('hidden');
            }
        } else {
            document.querySelectorAll('.menu-options').forEach(menu => {
                menu.classList.add('hidden');
            });
        }
    });
    
    
    afficherTweets();
});