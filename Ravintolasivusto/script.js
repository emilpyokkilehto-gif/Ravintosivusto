"use strict";


// Nämä on meidän tietoa tässävaiheessa. Myöhemmin nämä voidaan hakea palvelimelta.
const ravintolatiedot = [
    { id: 1, nimi:  "Pizzeria Diablo", kunta: "Espoo", arvosana: 4.5, kuvaus: "Parhaat pizzat Espoossa." },
    { id: 2, nimi: "Sushi World", kunta: "Helsinki", arvosana: 4.7, kuvaus: "Tuoreimmat sushit kaupungissa." },
    { id: 3, nimi: "Burger House", kunta: "Tampere", arvosana: 4.2, kuvaus: "Maukkaimmat burgerit." },
    { id: 4, nimi: "Pasta Palace", kunta: "Turku", arvosana: 4.6, kuvaus: "Italialaiset pastat parhaimmillaan." },
    { id: 5, nimi: "Curry Corner", kunta: "Oulu", arvosana: 4.3, kuvaus: "Mausteiset intialaiset herkut." }
];
// Funktio reseptien napille, jos haluan pitää sen.
function naytaReseptit() {
    alert("Tämä on resepti. Palataan tähän myöhemmin.");
}