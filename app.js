// --- UTILS : GESTION DES DONNÉES LOCALES ---
const getData = (key) => JSON.parse(localStorage.getItem(key)) || [];
const setData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// --- NAVIGATION ---
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const id = link.getAttribute("href");
        document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
        document.querySelectorAll("#nav-links a").forEach(a => a.classList.remove("active"));
        document.querySelector(id).classList.add("active");
        link.classList.add("active");
        document.getElementById("topbar-text").innerText = "FERME DU PETIT CHICOT > " + id.replace('#','').toUpperCase();
    });
});

// --- GRAPHIQUE CHART.JS ---
let chartObj = null;
function dessinerGraphique() {
    const ctx = document.getElementById('myChart');
    if (!ctx) return;
    const ca = getData("gc_commandes").reduce((a, c) => a + parseFloat(c.total), 0);
    const deps = getData("gc_depenses").reduce((a, d) => a + d.montant, 0);
    
    if (chartObj) chartObj.destroy();
    chartObj = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Ventes (Revenus)', 'Dépenses (Charges)'],
            datasets: [{ 
                label: 'Montant ($)', 
                data: [ca, deps], 
                backgroundColor: ['#52b788', '#e74c3c'], 
                borderRadius: 8 
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}

// --- GESTION CLIENTS & ABONNEMENTS ---
document.getElementById("clientForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const clis = getData("gc_clients");
    clis.push({ 
        nom: document.getElementById("clientNom").value, 
        tel: document.getElementById("clientTel").value,
        panier: document.getElementById("clientAbonnement").value
    });
    setData("gc_clients", clis);
    e.target.reset();
    afficherClients();
});

function afficherClients() {
    const grid = document.getElementById("clientsGrid");
    grid.innerHTML = getData("gc_clients").map((c, i) => `
        <div class="list-item">
            <span>
                <b>${c.nom}</b>
                ${c.tel ? '<br><small>📞 ' + c.tel + '</small>' : ''}
                ${c.panier !== 'Aucun' ? '<br><small style="color:var(--primary)">🥗 Panier : ' + c.panier + '</small>' : ''}
            </span>
            <button onclick="supprimerItem('gc_clients', ${i})" style="color:red; background:none; border:none; cursor:pointer;">✖</button>
        </div>
    `).join('');
    updateSelects();
    mettreAJourDashboard();
}

// --- GESTION DÉPENSES ---
document.getElementById("depenseForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const deps = getData("gc_depenses");
    deps.push({ nom: document.getElementById("depenseNom").value, montant: parseFloat(document.getElementById("depenseMontant").value) });
    setData("gc_depenses", deps);
    e.target.reset();
    afficherDepenses();
});

function afficherDepenses() {
    document.getElementById("depensesGrid").innerHTML = getData("gc_depenses").map((d, i) => `
        <div class="list-item">
            <span><b>${d.nom}</b></span> 
            <span>-${d.montant}$ <button onclick="supprimerItem('gc_depenses', ${i})" style="margin-left:10px; border:none; background:none; cursor:pointer;">✖</button></span>
        </div>
    `).join('');
    mettreAJourDashboard();
}

// --- GESTION VENTES ---
document.getElementById("commandeForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cmds = getData("gc_commandes");
    const prods = getData("gc_produits");
    const pIdx = document.getElementById("commandeProduit").value;
    const qte = parseInt(document.getElementById("commandeQuantite").value);
    
    if(prods[pIdx].stock < qte) return alert("Attention : Stock insuffisant !");
    
    cmds.push({ 
        client: document.getElementById("commandeClient").options[document.getElementById("commandeClient").selectedIndex].text, 
        produit: prods[pIdx].nom, 
        total: (prods[pIdx].prix * qte).toFixed(2), 
        date: new Date().toLocaleDateString() 
    });
    
    prods[pIdx].stock -= qte;
    setData("gc_produits", prods);
    setData("gc_commandes", cmds);
    afficherCommandes(); afficherProduits();
});

function afficherCommandes() {
    document.getElementById("commandesGrid").innerHTML = getData("gc_commandes").map((c, i) => `
        <div class="list-item">
            <span><b>${c.client}</b><br><small>${c.produit} (${c.date})</small></span> 
            <span>${c.total}$ <button onclick="supprimerItem('gc_commandes', ${i})" style="margin-left:10px; border:none; background:none; cursor:pointer;">✖</button></span>
        </div>
    `).join('');
    mettreAJourDashboard();
}

// --- DASHBOARD & EXPORT ---
function mettreAJourDashboard() {
    const cmds = getData("gc_commandes");
    const prods = getData("gc_produits");
    const deps = getData("gc_depenses");

    const ca = cmds.reduce((a, c) => a + parseFloat(c.total), 0);
    const totalDeps = deps.reduce((a, d) => a + d.montant, 0);

    document.getElementById("kpi-total-commandes").innerText = cmds.length;
    document.getElementById("kpi-ruptures").innerText = prods.filter(p => p.stock < 5).length;
    document.getElementById("kpi-ca").innerText = ca.toFixed(2) + "$";
    document.getElementById("kpi-benefice").innerText = (ca - totalDeps).toFixed(2) + "$";
    document.getElementById("kpi-clients").innerText = getData("gc_clients").length;
    
    dessinerGraphique();
}

document.getElementById("btn-export")?.addEventListener("click", () => {
    let csv = "Type;Nom;Valeur;Date\n";
    csv += getData("gc_commandes").map(c => `Vente;${c.client};${c.total};${c.date}`).join('\n') + "\n";
    csv += getData("gc_depenses").map(d => `Depense;${d.nom};${d.montant};-`).join('\n');
    
    const link = document.createElement("a");
    link.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);
    link.download = `rapport_ferme_du_petit_chicot_${new Date().toLocaleDateString()}.csv`;
    link.click();
});

// --- FONCTIONS SYSTÈME ---
window.supprimerItem = (k, i) => { 
    if(confirm("Confirmer la suppression ?")) { 
        const d = getData(k); d.splice(i,1); setData(k,d); 
        location.reload(); 
    } 
};

function updateSelects() {
    const cSel = document.getElementById("commandeClient");
    const pSel = document.getElementById("commandeProduit");
    if(!cSel || !pSel) return;
    cSel.innerHTML = getData("gc_clients").map((c,i)=>`<option value="${i}">${c.nom}</option>`).join('');
    pSel.innerHTML = getData("gc_produits").map((p,i)=>`<option value="${i}">${p.nom} (S:${p.stock})</option>`).join('');
}

function afficherProduits() {
    const grid = document.getElementById("produitsGrid");
    grid.innerHTML = getData("gc_produits").map((p,i)=>`
        <div class="list-item" style="border-left:5px solid ${p.stock < 5 ? 'var(--warning)' : 'var(--success)'}">
            <span><b>${p.nom}</b><br><small>${p.prix}$ l'unité</small></span> 
            <span>Stock: <b>${p.stock}</b> <button onclick="supprimerItem('gc_produits', ${i})" style="margin-left:10px; border:none; background:none; cursor:pointer;">✖</button></span>
        </div>
    `).join('');
    updateSelects();
    mettreAJourDashboard();
}

document.getElementById("produitForm")?.addEventListener("submit", (e)=>{
    e.preventDefault();
    const p = getData("gc_produits");
    p.push({
        nom: document.getElementById("produitNom").value, 
        prix: parseFloat(document.getElementById("produitPrix").value), 
        stock: parseInt(document.getElementById("produitStock").value)
    });
    setData("gc_produits", p); 
    e.target.reset();
    afficherProduits();
});

document.getElementById("param-reset")?.addEventListener("click", () => { 
    if(confirm("ATTENTION : Voulez-vous vraiment effacer TOUTES les données de la ferme ?")) { 
        localStorage.clear(); location.reload(); 
    } 
});

// --- INITIALISATION AU CHARGEMENT ---
afficherProduits(); afficherClients(); afficherCommandes(); afficherDepenses();