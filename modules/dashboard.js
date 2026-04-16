/* ============================
   DASHBOARD — Module
============================ */

function getData() {
    const produits = JSON.parse(localStorage.getItem("produits")) || [];
    const clients = JSON.parse(localStorage.getItem("clients")) || [];
    const commandes = JSON.parse(localStorage.getItem("commandes")) || [];
    return { produits, clients, commandes };
}

function updateKPIs() {
    const { produits, clients, commandes } = getData();

    const totalCommandes = commandes.length;

    const todayStr = new Date().toLocaleDateString();
    const commandesJour = commandes.filter(c =>
        (new Date(c.date)).toLocaleDateString() === todayStr
    ).length;

    const enCours = commandes.filter(c => c.statut === "En cours").length;

    const ruptures = produits.filter(p => p.stock <= 0).length;

    const clientsActifs = clients.length;

    let ca = 0;
    commandes.forEach(c => {
        const p = produits[c.produitIndex];
        if (p) ca += p.prix * c.quantite;
    });

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    setText("kpi-total-commandes", totalCommandes);
    setText("kpi-commandes-jour", commandesJour);
    setText("kpi-commandes-encours", enCours);
    setText("kpi-ruptures", ruptures);
    setText("kpi-clients", clientsActifs);
    setText("kpi-ca", ca.toFixed(2) + " $");
}

export function initDashboard() {
    updateKPIs();

    // Optionnel : rafraîchir périodiquement
    setInterval(updateKPIs, 5000);
}
