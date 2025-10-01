document.addEventListener("DOMContentLoaded", function() {
  const boutonsAcheter = document.querySelectorAll(".acheter");
  const boutonsLouer = document.querySelectorAll(".louer");

  let panier = [];

  function afficherPanier() {
    const panierDiv = document.getElementById("panier");
    panierDiv.innerHTML = "<h3>Panier :</h3>";

    if (panier.length === 0) {
      panierDiv.innerHTML += "<p>Votre panier est vide.</p>";
    } else {
      let total = 0;
      panier.forEach((item, index) => {
        total += parseFloat(item.prix);
        panierDiv.innerHTML += `
          <p>
            ${index + 1}. ${item.nom} - ${item.prix}€ 
            <button onclick="supprimerArticle(${index})">❌</button>
          </p>
        `;
      });
      panierDiv.innerHTML += `<p><strong>Total : ${total}€</strong></p>`;
    }
  }

  window.supprimerArticle = function(index) {
    panier.splice(index, 1);
    afficherPanier();
  };

  boutonsAcheter.forEach(bouton => {
    bouton.addEventListener("click", () => {
      panier.push({ nom: bouton.dataset.nom + " (Achat)", prix: bouton.dataset.prix });
      afficherPanier();
    });
  });

  boutonsLouer.forEach(bouton => {
    bouton.addEventListener("click", () => {
      panier.push({ nom: bouton.dataset.nom + " (Location)", prix: bouton.dataset.prix });
      afficherPanier();
    });
  });

  afficherPanier();
});
