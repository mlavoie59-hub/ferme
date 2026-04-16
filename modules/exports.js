/* ============================
   EXPORTS — Module simple
============================ */

function downloadFile(filename, content, type = "text/csv") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

function exportCommandesCSV() {
    const commandes = JSON.parse(localStorage.getItem("commandes")) || [];
    const produits = JSON.parse(localStorage.getItem("produits")) || [];
    const clients = JSON.parse(localStorage.getItem("clients")) || [];

    const rows = [
        ["Client", "Produit", "Quantité", "Statut", "Date"]
    ];

    commandes.forEach(c => {
        const client = clients[c.clientIndex];
        const produit = produits[c.produitIndex];

        rows.push([
            client ? client.nom : "Client supprimé",
            produit ? produit.nom : "Produit supprimé",
            c.quantite,
            c.statut,
            c.date
        ]);
    });

    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\n");
    downloadFile("commandes.csv", csv, "text/csv");
}

export function initExports() {
    const btnExcel = document.getElementById("exportExcel");
    const btnPDF = document.getElementById("exportPDF");

    if (btnExcel) {
        btnExcel.addEventListener("click", () => {
            exportCommandesCSV();
        });
    }

    if (btnPDF) {
        btnPDF.addEventListener("click", () => {
            alert("Export PDF simplifié à implémenter plus tard.");
        });
    }
}
