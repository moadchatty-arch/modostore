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
  let taille = document.getElementById("taille").value;
  let couleur = document.getElementById("couleur").value;
  let msg = `سلام بغيت نكوموندي: ${selectedProduct} | Taille: ${taille} | Couleur: ${couleur}`;
  window.open("https://wa.me/212604334451?text=" + encodeURIComponent(msg));
  closePopup();
}
