/* ============================
   PARAMÈTRES — Module
============================ */

function toggleDarkMode() {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

function initThemeButton() {
    const btn = document.getElementById("param-theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", toggleDarkMode);
}

function initLang() {
    const select = document.getElementById("param-lang");
    if (!select) return;

    const saved = localStorage.getItem("lang");
    if (saved) select.value = saved;

    select.addEventListener("change", () => {
        localStorage.setItem("lang", select.value);
    });
}

function initReset() {
    const btn = document.getElementById("param-reset");
    if (!btn) return;

    btn.addEventListener("click", () => {
        if (!confirm("Réinitialiser toutes les données ?")) return;

        localStorage.removeItem("produits");
        localStorage.removeItem("clients");
        localStorage.removeItem("commandes");

        location.reload();
    });
}

export function initParametres() {
    initThemeButton();
    initLang();
    initReset();
}
