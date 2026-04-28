const kgInput = document.getElementById('kg');
const btn = document.getElementById('convert-btn');
const poundsInput = document.getElementById('pnds');
const ouncesInput = document.getElementById('oncs');
const gramsInput = document.getElementById('gr');

function convertWeight() {
    const kgValue = parseFloat(kgInput.value);
    if (!isNaN(kgValue)) {
        poundsInput.value = (kgValue * 2.20462).toFixed(2);
        ouncesInput.value = (kgValue * 35.274).toFixed(2);
        gramsInput.value = (kgValue * 1000).toFixed(0);
    }
}

btn.addEventListener('click', convertWeight);
kgInput.addEventListener('input', convertWeight); // ავტომატური თვლა წერისას