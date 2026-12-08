const programari = [];
function programeazaAntrenament(membru, antrenor, ora) {
    programari.push({ membru, antrenor, ora });
}
module.exports = { programari, programeazaAntrenament };
function marcheazaPlatit(index) { if (programari[index]) programari[index].platit = true; }

// Verificare limită zilnică de programări (Issue #4)
const LIMITA_ZILNICA_PROGRAMARI = 10;

function verificaLimitaZilnica(programariExistente, dataSelectata) {
    const programariInAceeasiZi = programariExistente.filter(
        (prog) => prog.data === dataSelectata
    );

    if (programariInAceeasiZi.length >= LIMITA_ZILNICA_PROGRAMARI) {
        console.log(`Atenție: S-a atins limita zilnică de ${LIMITA_ZILNICA_PROGRAMARI} programări pentru data ${dataSelectata}.`);
        return false;
    }
    return true;
}