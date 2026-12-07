const preturiAbonamente = { Lunar: 150, Trimestrial: 400, Anual: 1400 };
function calculeazaPret(tip) {
    return preturiAbonamente[tip] || 0;
}
module.exports = { calculeazaPret };
function aplicaReducereStudent(pret) { return pret * 0.8; }
// Validare pret minim
// Validare prețuri negative pentru abonamente (Issue #1)
function valideazaPretAbonament(pret) {
    if (typeof pret !== "number" || isNaN(pret) || pret <= 0) {
        console.log("Eroare: Prețul abonamentului trebuie să fie un număr pozitiv mai mare decât 0.");
        return false;
    }
    return true;
}