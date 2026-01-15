let selectedProducts ;

function filter(type) {
  document.querySelectorAll(".product-card").forEach(p => {
    if (type === "all" || p.classList.contains(type)) {
      p.style.display = "block";
    } else {
      p.style.display = "none";
    }
  });
}

function openPopup(product) {
  selectedProduct = product;
  document.getElementById("popup-product").innerText = product;
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function sendWhatsApp() {
  let taille = document.getElementById("taille").value;
  let couleur = document.getElementById("couleur").value;
  let msg = `سلام بغيت نكوموندي: ${selectedProduct} | Taille: ${taille} | Couleur: ${couleur}`;
  window.open("https://wa.me/212604334451?text=" + encodeURIComponent(msg));
  closePopup();
}
let selectedProduct= "";

function filter(type) {
  document.querySelectorAll(".product-card").forEach(p => {
    if (type === "all" || p.classList.contains(type)) {
      p.style.display = "block";
    } else {
      p.style.display = "none";
    }
  });
}

function openPopup(product) {
  selectedProduct = product;
  document.getElementById("popup-product").innerText = product;
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function sendWhatsApp() {
    // 1. Kan-akhdou smiya d l-montaj men l-popup nichan
    let produit = document.getElementById('popup-product').innerText;
    
    // 2. Kan-akhdou taille o couleur
    let taille = document.getElementById("taille").value;
    let couleur = document.getElementById("couleur").value;

    // 3. Kan-akhdou Nom o Adresse li zadti f HTML
    let nom = document.getElementById("nom_client").value;
    let adresse = document.getElementById("adresse_client").value;

    // 4. Verifier wach ammer smiytou o l-adresse
    if (nom.trim() === "" || adresse.trim() === "") {
        alert("3afak dakhel smiytk o l-adresse dyalk!");
        return;
    }

    // 5. Gad l-message b darija m-namma
    let msg = `Salam, bghit n-commander had l-montaj:%0A` +
              `*Produit:* ${produit}%0A` +
              `*Taille:* ${taille}%0A` +
              `*Couleur:* ${couleur}%0A` +
              `--------------------------%0A` +
              `*Nom:* ${nom}%0A` +
              `*Adresse:* ${adresse}`;

    // 6. Iftah WhatsApp (khallit lik nemrtk li kant f t-swira)
    window.open("https://wa.me/212604334451?text=" + msg);
    
    // 7. Sedd l-popup melli i-sift
    closePopup();
}