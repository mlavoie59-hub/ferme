// ==========================================
// 1. INITIALISATION & NAVIGATION
// ==========================================
const sections = document.querySelectorAll(".section");
const sidebarLinks = document.querySelectorAll(".sidebar a");
const menuBtn = document.getElementById("menu-btn");
const sidebar = document.querySelector(".sidebar");

// Afficher une section spécifique
function afficherSection(id) {
    sections.forEach(sec => sec.classList.remove("active"));
    const cible = document.querySelector(id);
    if (cible) {
        cible.classList.add("active");
        window.location.hash = id;
    }
}

// Navigation clic
sidebarLinks.forEach(lien => {
    lien.addEventListener("click", (e) => {
        e.preventDefault();
        const id = lien.getAttribute("href");
        afficherSection(id);
        sidebar.classList.remove("open"); // Ferme le menu sur mobile
    });
});

// Menu Burger
menuBtn?.addEventListener("click", () => sidebar.classList.toggle("open"));

// ==========================================
// 2. MODE SOMBRE
// ==========================================
const toggleDark = document.getElementById("toggle-dark");
if (toggleDark) {
    toggleDark.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        localStorage.setItem("gc_darkmode", document.body.classList.contains("dark") ? "1" : "0");
    });
}
if (localStorage.getItem("gc_darkmode") === "1") document.body.classList.add("dark");

// ==========================================
// 3. GESTION DES CLIENTS
// ==========================================
const clientForm = document.getElementById("clientForm");
const clientsGrid = document.getElementById("clientsGrid");

function afficherClients() {
    if (!clientsGrid) return;
    const clients = JSON.parse(localStorage.getItem("gc_clients")) || [];
    clientsGrid.innerHTML = "";

    if (clients.length === 0) {
        clientsGrid.innerHTML = "<p style='padding:20px; color:gray;'>Aucun client enregistré.</p>";
        return;
    }

    clients.forEach((client, index) => {
        const card = document.createElement("div");
        card.className = "client-card-item"; // Utilise ton style existant
        card.style = "background:var(--bg-card); padding:15px; border-radius:10px; margin-bottom:10px; box-shadow:0 2px 5px rgba(0,0,0,0.1); border-left: 5px solid #6c5ce7;";
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between;">
                <strong>${client.nom}</strong>
                <button onclick="supprimerClient(${index})" style="background:none; border:none; color:red; cursor:pointer;">✖</button>
            </div>
            <p><small>📧 ${client.email}</small></p>
            <p><small>📞 ${client.tel}</small></p>
            <p><small>📍 ${client.adresse}</small></p>
        `;
        clientsGrid.appendChild(card);
    });
}

if (clientForm) {
    clientForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nouveauClient = {
            nom: document.getElementById("clientNom").value,
            email: document.getElementById("clientEmail").value,
            tel: document.getElementById("clientTel").value,
            adresse: document.getElementById("clientAdresse").value
        };
        const clients = JSON.parse(localStorage.getItem("gc_clients")) || [];
        clients.push(nouveauClient);
        localStorage.setItem("gc_clients", JSON.stringify(clients));
        clientForm.reset();
        afficherClients();
        alert("Client ajouté !");
    });
}

window.supprimerClient = (index) => {
    let clients = JSON.parse(localStorage.getItem("gc_clients")) || [];
    clients.splice(index, 1);
    localStorage.setItem("gc_clients", JSON.stringify(clients));
    afficherClients();
};

// ==========================================
// 4. GESTION DES PRODUITS
// ==========================================
const produitForm = document.querySelector("#produits form");
const produitsList = document.querySelector(".inventory_2.Liste.des.produits"); // À adapter selon ton HTML exact

function afficherProduits() {
    const produitsArea = document.getElementById("produitsGrid") || document.querySelector("#produits .client-card:last-child");
    if (!produitsArea) return;

    const produits = JSON.parse(localStorage.getItem("gc_produits")) || [];
    // On crée un conteneur si nécessaire
    let grid = document.getElementById("pGrid");
    if(!grid) {
        grid = document.createElement("div");
        grid.id = "pGrid";
        produitsArea.appendChild(grid);
    }
    grid.innerHTML = "";

    produits.forEach((p, index) => {
        const div = document.createElement("div");
        div.style = "display:flex; align-items:center; gap:15px; padding:10px; border-bottom:1px solid #eee;";
        div.innerHTML = `
            <img src="${p.img || 'https://via.placeholder.com/50'}" width="50" style="border-radius:5px">
            <div style="flex:1"><strong>${p.nom}</strong> - ${p.prix}$</div>
            <div>Stock: <b>${p.stock}</b></div>
            <button onclick="supprimerProduit(${index})" style="color:red; background:none; border:none; cursor:pointer;">✖</button>
        `;
        grid.appendChild(div);
    });
}

// On suppose que ton formulaire produit est le premier du bloc #produits
const formP = document.querySelector("#produits form");
if(formP) {
    formP.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputs = formP.querySelectorAll("input");
        const nouveauProd = {
            nom: inputs[0].value,
            prix: inputs[1].value,
            stock: inputs[2].value,
            img: inputs[3].value
        };
        const produits = JSON.parse(localStorage.getItem("gc_produits")) || [];
        produits.push(nouveauProd);
        localStorage.setItem("gc_produits", JSON.stringify(produits));
        formP.reset();
        afficherProduits();
        alert("Produit ajouté !");
    });
}

window.supprimerProduit = (index) => {
    let produits = JSON.parse(localStorage.getItem("gc_produits")) || [];
    produits.splice(index, 1);
    localStorage.setItem("gc_produits", JSON.stringify(produits));
    afficherProduits();
};

// ==========================================
// 5. CHARGEMENT INITIAL
// ==========================================
window.addEventListener("load", () => {
    const hash = window.location.hash || "#dashboard";
    afficherSection(hash);
    afficherClients();
    afficherProduits();
});

// Bouton réinitialiser (Paramètres)
const resetBtn = document.querySelector(".btn-danger") || document.querySelector("button[delete]");
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        if(confirm("Voulez-vous vraiment supprimer toutes les données ?")) {
            localStorage.clear();
            location.reload();
        }
    });
}