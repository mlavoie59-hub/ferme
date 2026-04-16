/* ============================
   CLIENTS — Module
============================ */

let clients = JSON.parse(localStorage.getItem("clients")) || [];

function saveClients() {
    localStorage.setItem("clients", JSON.stringify(clients));
}

function getInitials(name) {
    return name
        .split(" ")
        .map(n => n[0].toUpperCase())
        .join("")
        .slice(0, 2);
}

export function afficherClients() {
    const container = document.getElementById("clientsGrid");
    if (!container) return;

    container.innerHTML = "";

    clients.forEach((c, index) => {
        const card = document.createElement("div");
        card.className = "client-item ripple";

        card.innerHTML = `
            <div class="client-avatar">${getInitials(c.nom)}</div>

            <div class="client-name">${c.nom}</div>

            <div class="client-info">
                <span class="material-icons-round">mail</span> ${c.email}
            </div>

            <div class="client-info">
                <span class="material-icons-round">call</span> ${c.tel}
            </div>

            <div class="client-info">
                <span class="material-icons-round">home</span> ${c.adresse}
            </div>

            <div class="client-actions">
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

    bindClientButtons();
}

function bindClientButtons() {
    document.querySelectorAll("[data-delete]").forEach(btn => {
        btn.addEventListener("click", () => {
            supprimerClient(btn.dataset.delete);
        });
    });

    document.querySelectorAll("[data-edit]").forEach(btn => {
        btn.addEventListener("click", () => {
            modifierClient(btn.dataset.edit);
        });
    });
}

function supprimerClient(index) {
    clients.splice(index, 1);
    saveClients();
    afficherClients();
}

function modifierClient(index) {
    const c = clients[index];
    if (!c) return;

    const nom = prompt("Nom :", c.nom);
    const email = prompt("Email :", c.email);
    const tel = prompt("Téléphone :", c.tel);
    const adresse = prompt("Adresse :", c.adresse);

    if (!nom || !email || !tel || !adresse) return;

    clients[index] = { nom, email, tel, adresse };
    saveClients();
    afficherClients();
}

export function initClients() {
    const form = document.getElementById("clientForm");
    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();

        const nom = document.getElementById("clientNom").value.trim();
        const email = document.getElementById("clientEmail").value.trim();
        const tel = document.getElementById("clientTel").value.trim();
        const adresse = document.getElementById("clientAdresse").value.trim();

        clients.push({ nom, email, tel, adresse });
        saveClients();
        afficherClients();

        form.reset();
    });

    afficherClients();
}
