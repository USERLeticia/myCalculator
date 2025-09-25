const display = document.querySelector('#display');
const buttons = document.querySelectorAll('button');
const themeToggleBtn = document.querySelector('.theme-toggler');
const calculator = document.querySelector('.calculator');

let isDark = true;

buttons.forEach((item) => {
    item.addEventListener('click', () => {
        const id = item.id;

        if (id === 'clear') {
            display.innerText = '';
        } else if (id === 'backspace') {
            let string = display.innerText.toString();
            display.innerText = string.slice(0, -1);
        } else if (id === 'equal') {
            if (display.innerText !== '') {
                try {
                    display.innerText = eval(display.innerText);
                } catch {
                    display.innerText = 'Error';
                    setTimeout(() => (display.innerText = ''), 2000);
                }
            } else {
                display.innerText = 'Empty!';
                setTimeout(() => (display.innerText = ''), 2000);
            }
        } else {
            display.innerText += id;
        }
    });
});

themeToggleBtn.addEventListener('click', () => {
    calculator.classList.toggle('dark');
    themeToggleBtn.classList.toggle('active');
    isDark = !isDark;
});
