const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+'
];

const buttonsContainer = document.querySelector('.buttons');
const display = document.getElementById('display');

buttons.forEach(text => {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.onclick = () => handleClick(text);
    buttonsContainer.appendChild(btn);
});

function handleClick(value) {
    if (value === '=') {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = 'Error';
        }
    } else if (value === 'C') {
        display.value = '';
    } else {
        display.value += value;
    }
}
