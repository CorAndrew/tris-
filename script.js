let turnoGiocatore1 = true; // Giocatore 1: X
let giocoTerminato = false; // Fine del giuoco
let mosseEffettuate = 0; // Pareggio

function gioca(idCella) {
    let cella = document.getElementById(idCella);
    let bottone = cella.querySelector("button");

    // Assegnazione simbolo
    if (turnoGiocatore1) {
        bottone.innerHTML = "X";
    } 
        else {
            bottone.innerHTML = "O";
    }
    mosseEffettuate++;
    
    // Controllo se c'è un vincitore
    if (vittoria()) {
        let vincitore;
    if (turnoGiocatore1) {
        vincitore = "Giocatore 1";
    } 
        else {
            vincitore = "Giocatore 2";
    }
    giocoTerminato = true;
    alert(`Il vincitore è: ${vincitore}!`);

} 
    else if (mosseEffettuate == 9) {
        giocoTerminato = true;
        alert("Pareggio!")
}
    // Passaggio turno
    turnoGiocatore1 = !turnoGiocatore1;
}

// Funzione per confrontare le celle
function confronta(id1, id2, id3) {
    let v1 = document.getElementById(id1).innerText;
    let v2 = document.getElementById(id2).innerText;
    let v3 = document.getElementById(id3).innerText;
    // Devono essere uguali e non devono essere vuote
    return (v1 === v2 && v2 === v3 && v1 !== "V");
}

function vittoria() {
    // Righe
    if (confronta("a1", "a2", "a3")) return true;
    if (confronta("b1", "b2", "b3")) return true;
    if (confronta("c1", "c2", "c3")) return true;
    // Colonne
    if (confronta("a1", "b1", "c1")) return true;
    if (confronta("a2", "b2", "c2")) return true;
    if (confronta("a3", "b3", "c3")) return true;
    // Diagonali
    if (confronta("a1", "b2", "c3")) return true;
    if (confronta("a3", "b2", "c1")) return true;

    return false;
}