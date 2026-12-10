"use strict";

let stickers = [
    "Lew", 'Panda', 'Delfin', 'India call center','zolw'
]

console.log(stickers[0]);
console.log(stickers.length);

function drawSticker(){
    let index   = Math.floor(Math.random() * stickers.length);
    return stickers[index];
    }    let counter = 0;
    let table = document.getElementById('album');

    function drawRank(){
    let roll = Math.random();
    if(roll < 0.05) return "Legendarna"
    if (roll < 0.4) return 'epickie'
    if (roll < 0.4) return 'Rzadka'
    return 'zwykla';
}
    function addToAlbum(){                 
        let sticker = drawSticker();
        let rank = drawRank()
        counter = counter + 1;
        let row = table.insertRow();
        row.insertCell().textContent = counter;
        row.insertCell().textContent = sticker;
        row.insertCell().textContent = rank;
        row.classList.add(rank);

    }

function drawRank(){
    let roll = Math.random();
    if(roll < 0.05) return "Legendarna"
    if (roll < 0.4) return 'epickie'
    if (roll < 0.4) return 'Rzadka'
    return 'zwykla';
}



    let btn = document.getElementById('draw-btn');
    btn.addEventListener("click", addToAlbum);
