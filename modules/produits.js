/* ============================
   PRODUITS — Module
============================ */

let produits = JSON.parse(localStorage.getItem("produits")) || [];

function saveProduits() {
    localStorage.setItem("produits", JSON.stringify(produits));
}

export function afficherProduits() {
    const container = document.getElementById("productsGrid");
    if (!container) return;

    container.innerHTML = "";

    produits.forEach((p, index) => {
        const stockClass =
            p.stock <= 0 ? "stock-out" :
            p.stock < 5 ? "stock-low" :
            "stock-ok";

        const card = document.createElement("div");
        card.className = "product-item ripple";

        card.innerHTML = `
            <img loading="lazy" src="${p.image || 'https://via.placeholder.com/200'}" class="product-img">

            <div class="product-info">${p.nom} — ${p.prix.toFixed(2)} $</div>

            <span class="stock-badge ${stockClass}">
                ${p.stock <= 0 ? "Rupture" : p.stock < 5 ? "Stock bas" : "En stock"} (${p.stock})
            </span>

            <div class="product-actions">
                <button class="btn-small btn-edit ripple" data-edit="${index}">
                    <span class="material-icons-round">edit</span> Modifier
                </button>

                <button class="btn-small btn-delete ripple" data-delete="${index}">
                    <span class="material-icons-round">delete</span> Supprimer
                </button>
            </div>
        `;

        container.appendChild(card);
    });

    bindProductButtons();
}

function bindProductButtons() {
    document.querySelectorAll("[data-delete]").forEach(btn => {
        btn.addEventListener("click", () => {
            supprimerProduit(btn.dataset.delete);
        });
    });

    document.querySelectorAll("[data-edit]").forEach(btn => {
        btn.addEventListener("click", () => {
            modifierProduit(btn.dataset.edit);
        });
    });
}

function supprimerProduit(index) {
    produits.splice(index, 1);
    saveProduits();
    afficherProduits();
}

function modifierProduit(index) {
    const p = produits[index];
    if (!p) return;

    const nom = prompt("Nom :", p.nom);
    const prix = parseFloat(prompt("Prix :", p.prix));
    const stock = parseInt(prompt("Stock :", p.stock));
    const image = prompt("Image URL :", p.image);

    if (!nom || isNaN(prix) || isNaN(stock)) return;

    produits[index] = { nom, prix, stock, image };
    saveProduits();
    afficherProduits();
}

export function initProduits() {
    const form = document.getElementById("productForm");
    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();

        const nom = document.getElementById("pNom").value.trim();
        const prix = parseFloat(document.getElementById("pPrix").value);
        const stock = parseInt(document.getElementById("pStock").value);
        const image = document.getElementById("pImage").value.trim();

        produits.push({ nom, prix, stock, image });
        saveProduits();
        afficherProduits();

        form.reset();
    });

    afficherProduits();
}
