let pElem = document.getElementById("szoveg");
let inputElem = document.getElementById("tevekenyseg");
let gombElem = document.getElementById("gomb");

pElem.innerHTML = "valami";
inputElem.value = "Masik valami";
gombElem.addEventListener("click", fuggvenyem);

let tevLista = [];

function fuggvenyem() {
    console.log("jo hogy kattintottal");

    let adat = inputElem.value;
    tevLista.push(adat);
    listaKiiras(tevLista);
    tasklistKiir(tevListaObj)
}

function listaKiiras(tevLista) {
    let szoveg = " ";
    szoveg += "<ol>";
    for (let i = 0; i < tevLista.length; i++) {
        szoveg += `<li>${tevLista[i]}</li>`;
    }
    szoveg += "</ol>";

    pElem.innerHTML = szoveg;
}

/*Objektum - JSON*/

let tevObj1 = {
    nev: "Házi feladat elkészítése",
    allapot: "Várat magára",
    fontossag: true,
};

let tevObj2 = {
    nev: "Vacsora elkészítése",
    allapot: "Folyamatban",
    fontossag: true,
};

let tevListaObj = [
    {
    nev: "Házi feladat elkészítése",
    allapot: "Várat magára",
    fontossag: true,
    },
    {
    nev: "Vacsora elkészítése",
    allapot: "Folyamatban",
    fontossag: true,
    }
];

function tasklistKiir(tevListaObj){
    let szoveg = " ";
    szoveg += "<ol>";
    for (let i = 0; i < tevListaObj.length; i++) {
        szoveg += `
                    <span><h1>${tevListaObj[i].nev}</h1></span>
                    <span><b>${tevListaObj[i].allapot}</b></span><br>
                    <span><b>${tevListaObj[i].fontossag}</b></span>
            `;
    }
    szoveg += "</ol>";
    
    pElem.innerHTML = szoveg;
}

