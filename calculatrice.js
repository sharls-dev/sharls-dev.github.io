'use strict';

const displayEl = document.getElementById('display');
const historyEl = document.getElementById('history');
const keysEl = document.getElementById('keys');

let current = '0';
let previous = null;
let operator = null;
let shouldReset = false;

const opSymbols = {
    '+': '+',
    '-': '−',
    '*': '×',
    '/': '÷'
};

function updateScreen() {
    displayEl.textContent = current;
    if (previous !== null && operator !== null) {
        historyEl.textContent = `${previous} ${opSymbols[operator]}`;
    } else {
        historyEl.textContent = '';
    }

    document.querySelectorAll('.key-op').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.op === operator && shouldReset);
    });
}

function inputNumber(num) {
    if (current === 'Erreur') {
        current = '0';
    }

    if (shouldReset) {
        current = num === '.' ? '0.' : num;
        shouldReset = false;
    } else if (num === '.') {
        if (!current.includes('.')) {
            current += '.';
        }
    } else {
        current = current === '0' ? num : current + num;
    }
    updateScreen();
}

function chooseOperator(nextOp) {
    if (current === 'Erreur') return;

    if (previous !== null && operator !== null && !shouldReset) {
        const result = compute(previous, operator, current);
        current = result;
        if (result === 'Erreur') {
            previous = null;
            operator = null;
            shouldReset = true;
            updateScreen();
            return;
        }
    }

    previous = current;
    operator = nextOp;
    shouldReset = true;
    updateScreen();
}

function compute(aStr, op, bStr) {
    const a = parseFloat(aStr);
    const b = parseFloat(bStr);
    if (Number.isNaN(a) || Number.isNaN(b)) return '0';

    let res = 0;
    if (op === '+') res = a + b;
    if (op === '-') res = a - b;
    if (op === '*') res = a * b;
    if (op === '/') {
        if (b === 0) return 'Erreur';
        res = a / b;
    }

    return String(Number(res.toFixed(10)));
}

function handleEquals() {
    if (previous === null || operator === null) return;
    const result = compute(previous, operator, current);
    historyEl.textContent = `${previous} ${opSymbols[operator]} ${current} =`;
    current = result;
    previous = null;
    operator = null;
    shouldReset = true;
    displayEl.textContent = current;

    document.querySelectorAll('.key-op').forEach((btn) => btn.classList.remove('active'));
}

function handleAction(action) {
    if (action === 'clear') {
        current = '0';
        previous = null;
        operator = null;
        shouldReset = false;
        updateScreen();
    } else if (action === 'back') {
        if (current === 'Erreur' || shouldReset) {
            current = '0';
            shouldReset = false;
        } else {
            current = current.length > 1 ? current.slice(0, -1) : '0';
        }
        updateScreen();
    } else if (action === 'sign') {
        if (current === '0' || current === 'Erreur') return;
        current = current.startsWith('-') ? current.slice(1) : `-${current}`;
        updateScreen();
    } else if (action === 'percent') {
        if (current === 'Erreur') return;
        current = String(Number((parseFloat(current) / 100).toFixed(10)));
        updateScreen();
    } else if (action === 'equals') {
        handleEquals();
    }
}

keysEl.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;

    if (btn.dataset.num !== undefined) {
        inputNumber(btn.dataset.num);
    } else if (btn.dataset.op !== undefined) {
        chooseOperator(btn.dataset.op);
    } else if (btn.dataset.action !== undefined) {
        handleAction(btn.dataset.action);
    }
});

document.addEventListener('keydown', (event) => {
    if ((event.key >= '0' && event.key <= '9') || event.key === '.') {
        inputNumber(event.key);
    } else if (['+', '-', '*', '/'].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        handleEquals();
    } else if (event.key === 'Backspace') {
        handleAction('back');
    } else if (event.key === 'Escape') {
        handleAction('clear');
    }
});

updateScreen();