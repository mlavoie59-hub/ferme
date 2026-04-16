/* ============================
   COMMANDES — Module
============================ */

let commandes = JSON.parse(localStorage.getItem("commandes")) || [];
let produits = JSON.parse(localStorage.getItem("produits")) || [];
let clients = JSON.parse(localStorage.getItem("clients")) || [];

function saveCommandes() {
    localStorage.setItem("commandes", JSON.stringify(commandes));
}

function refreshData() {
    produits = JSON.parse(localStorage.getItem("produits")) || [];
    clients = JSON.parse(localStorage.getItem("clients")) || [];
}

function remplirSelects() {
    refreshData();

    const selClient = document.getElementById("commandeClient");
    const selProduit = document.getElementById("commandeProduit");
    if (!selClient || !selProduit) return;

    selClient.innerHTML = "";
    clients.forEach((c, index) => {
        const opt = document.createElement("option");
        opt.value = index;
        opt.textContent = c.nom;
        selClient.appendChild(opt);
    });

    selProduit.innerHTML = "";
    produits.forEach((p, index) => {
        const opt = document.createElement("option");
        opt.value = index;
        opt.textContent = `${p.nom} (${p.prix.toFixed(2)} $)`;
        selProduit.appendChild(opt);
    });
}

function renderCommandes(filter = "") {
    const container = document.getElementById("commandesGrid");
    if (!container) return;

    container.innerHTML = "";

    const lowerFilter = filter.toLowerCase();

    commandes.forEach((cmd, index) => {
        const client = clients[cmd.clientIndex];
        const produit = produits[cmd.produitIndex];

        const clientNom = client ? client.nom : "Client supprimé";
        const produitNom = produit ? produit.nom : "Produit supprimé";

        const texteRecherche = `${clientNom} ${produitNom} ${cmd.statut}`.toLowerCase();
        if (filter && !texteRecherche.includes(lowerFilter)) return;

        const card = document.createElement("div");
        card.className = "commande-item ripple";

        card.innerHTML = `
            <div class="commande-header">
                <span class="material-icons-round">receipt_long</span>
                <div>
                    <div class="commande-client">${clientNom}</div>
                    <div class="commande-date">${cmd.date}</div>
                </div>
                <span class="commande-status badge-${cmd.statut.replace(" ", "").toLowerCase()}">
                    ${cmd.statut}
                </span>
            </div>

            <div class="commande-body">
                <div class="commande-produit">${produitNom}</div>
                <div class="commande-qty">Quantité : ${cmd.quantite}</div>
            </div>

            <div class="commande-actions">
                <button class="btn-small btn-delete ripple" data-delete="${index}">
                    <span class="material-icons-round">delete</span> Supprimer
                </button>
            </div>
        `;

        container.appendChild(card);
    });

    bindCommandeButtons();
}

function bindCommandeButtons() {
    document.querySelectorAll("#commandesGrid [data-delete]").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = btn.dataset.delete;
            commandes.splice(index, 1);
            saveCommandes();
            renderCommandes(document.getElementById("search")?.value || "");
        });
    });
}

export function initCommandes() {
    const form = document.getElementById("commandeForm");
    const search = document.getElementById("search");
    if (!form) return;

    remplirSelects();
    renderCommandes();

    form.addEventListener("submit", e => {
        e.preventDefault();

        const clientIndex = parseInt(document.getElementById("commandeClient").value);
        const produitIndex = parseInt(document.getElementById("commandeProduit").value);
        const quantite = parseInt(document.getElementById("commandeQuantite").value);
        const statut = document.getElementById("commandeStatut").value;

        const date = new Date().toLocaleString();

        commandes.push({ clientIndex, produitIndex, quantite, statut, date });
        saveCommandes();
        renderCommandes(search?.value || "");

        form.reset();
        remplirSelects();
    });

    if (search) {
        search.addEventListener("input", () => {
            renderCommandes(search.value);
        });
    }
}
