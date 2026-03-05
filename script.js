
const countText = document.querySelector('#counter');
const btnPlus = document.querySelector('#increment');
const btnMinus = document.querySelector('#decrement');
const box = document.querySelector('#mouse-zone');
const coords = document.querySelector('#coords');
const input = document.querySelector('#color-input');

let count = 0;


btnPlus.onclick = function() {
    count = count + 1;
    countText.textContent = count;
    countText.style.color = 'green';
};


btnMinus.onclick = function() {
    if (count > 0) {
        count = count - 1;
        countText.textContent = count;
        countText.style.color = 'red';
    }
};


box.onmousemove = function(event) {
    coords.textContent = 'X: ' + event.offsetX + ', Y: ' + event.offsetY;
};


input.oninput = function() {
    document.body.style.backgroundColor = input.value;
};