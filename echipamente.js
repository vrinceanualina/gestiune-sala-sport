const echipamente = [
    { nume: "Banda alergare", stare: "Functional" },
    { nume: "Presa picioare", stare: "In mentenanta" }
];
module.exports = { echipamente };

// Funcție pentru calcularea stocului total de echipamente (Issue #2)
function calculeazaStocTotal(listaEchipamente) {
    if (!Array.isArray(listaEchipamente) || listaEchipamente.length === 0) {
        return 0;
    }
    return listaEchipamente.reduce((total, echipament) => {
        return total + (echipament.cantitate || echipament.stoc || 0);
    }, 0);
}