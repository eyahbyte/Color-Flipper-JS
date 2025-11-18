const btn = document.getElementById('btn');
const colorCode = document.getElementById('color-code');
const hex = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];

btn.addEventListener('click', function() {

    let hexColor = "#"; //--hex code string--//

    //--loop for 6 random char--//
    for (let i = 0; i < 6; i++){
        hexColor += hex[getRandomNumber()];
    }
    document.body.style.backgroundColor = hexColor;
    colorCode.textContent = hexColor;
});

function getRandomNumber() {
    
    return Math.floor(Math.random() * ( hex.length));
}
