// Ce code s'exécute immédiatement, que ce soit sur PC (navigateur) ou sur mobile
document.addEventListener('DOMContentLoaded', function() {
    afficherContacts();
    document.getElementById('addBtn').addEventListener('click', ajouterContact);
});

// Fonction pour ajouter un nouveau contact
function ajouterContact() {
    var nomInput = document.getElementById('nomInput');
    var telInput = document.getElementById('telInput');

    var nom = nomInput.value.trim();
    var tel = telInput.value.trim();

    // Vérification basique que les champs ne sont pas vides
    if (nom === "" || tel === "") {
        alert("Veuillez remplir le nom ET le téléphone.");
        return;
    }

    // Récupérer la liste existante depuis la mémoire ou créer un tableau vide
    var listeSaved = localStorage.getItem('contacts');
    var contacts = listeSaved ? JSON.parse(listeSaved) : [];

    // Ajouter le nouveau contact sous forme d'objet dans le tableau
    contacts.push({ nom: nom, tel: tel });

    // Sauvegarder le tableau mis à jour dans la mémoire locale
    localStorage.setItem('contacts', JSON.stringify(contacts));

    // Vider les cases de saisie pour le prochain ajout
    nomInput.value = "";
    telInput.value = "";

    // Actualiser l'affichage à l'écran
    afficherContacts();
}

// Fonction pour afficher la liste des contacts à l'écran
function afficherContacts() {
    var listeUl = document.getElementById('listeContacts');
    listeUl.innerHTML = ""; // On vide la liste visuelle avant de la reconstruire

    var listeSaved = localStorage.getItem('contacts');
    var contacts = listeSaved ? JSON.parse(listeSaved) : [];

    // Pour chaque contact dans la mémoire, on génère une ligne HTML
    contacts.forEach(function(contact, index) {
        var li = document.createElement('li');

        li.innerHTML = `
            <div class="contact-info">
                <span class="contact-nom">${contact.nom}</span>
                <span class="contact-tel">${contact.tel}</span>
            </div>
            <button class="delete-btn" onclick="supprimerContact(${index})">Supprimer</button>
        `;

        listeUl.appendChild(li);
    });
}

// Fonction pour supprimer un contact grâce à sa position (index)
window.supprimerContact = function(index) {
    var listeSaved = localStorage.getItem('contacts');
    var contacts = listeSaved ? JSON.parse(listeSaved) : [];

    // Supprimer l'élément du tableau
    contacts.splice(index, 1);

    // Enregistrer le nouveau tableau privé du contact supprimé
    localStorage.setItem('contacts', JSON.stringify(contacts));

    // Mettre à jour l'écran
    afficherContacts();
};