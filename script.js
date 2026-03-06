// ==========================================
// INICIALIZAÇÃO E LOCALSTORAGE
// ==========================================
// Tenta carregar os valores guardados. Se não houver nada, assume o valor 0.
// O parseInt converte o texto guardado de volta para um número matemático.
let peso = parseInt(localStorage.getItem('peso')) || 0;
let total = parseInt(localStorage.getItem('total')) || 0;

let countSashimi = parseInt(localStorage.getItem('countSashimi')) || 0;
let countSushi = parseInt(localStorage.getItem('countSushi')) || 0;
let countTemaki = parseInt(localStorage.getItem('countTemaki')) || 0;
let countSweet = parseInt(localStorage.getItem('countSweet')) || 0;

const dispPeso = document.getElementById('peso');
const dispTotal = document.getElementById('total');

function saveData() {
    localStorage.setItem('peso', peso);
    localStorage.setItem('total', total);
    localStorage.setItem('countSashimi', countSashimi);
    localStorage.setItem('countSushi', countSushi);
    localStorage.setItem('countTemaki', countTemaki);
    localStorage.setItem('countSweet', countSweet);
}

// Função auxiliar para atualizar a interface e, de imediato, guardar os dados
function updateDOM(idDisplay, count) {
    document.getElementById(idDisplay).innerHTML = count;
    dispTotal.innerHTML = total;
    dispPeso.innerHTML = peso;
    saveData(); 
}

function initDisplay() {
    document.getElementById('number').innerHTML = countSashimi;
    document.getElementById('numberSushi').innerHTML = countSushi;
    document.getElementById('numberTemaki').innerHTML = countTemaki;
    document.getElementById('numberSweet').innerHTML = countSweet;
    dispTotal.innerHTML = total;
    dispPeso.innerHTML = peso;
}

initDisplay();

// ==========================================
// 1. SASHIMI (Peso 1)
// ==========================================
document.getElementById('btnadd').onclick = () => {
    if (countSashimi < 999) { countSashimi++; peso++; total++; updateDOM('number', countSashimi); }
};
document.getElementById('btndim').onclick = () => {
    if (countSashimi > 0) { countSashimi--; peso--; total--; updateDOM('number', countSashimi); }
};
document.getElementById('reset').onclick = () => {
    peso -= countSashimi; total -= countSashimi; countSashimi = 0;
    updateDOM('number', countSashimi);
};

// ==========================================
// 2. SUSHI (Peso 3)
// ==========================================
document.getElementById('btnaddSushi').onclick = () => {
    if (countSushi < 500) { countSushi++; peso += 3; total++; updateDOM('numberSushi', countSushi); }
};
document.getElementById('btndimSushi').onclick = () => {
    if (countSushi > 0) { countSushi--; peso -= 3; total--; updateDOM('numberSushi', countSushi); }
};
document.getElementById('resetSushi').onclick = () => {
    peso -= (countSushi * 3); total -= countSushi; countSushi = 0;
    updateDOM('numberSushi', countSushi);
};

// ==========================================
// 3. TEMAKI (Peso 10)
// ==========================================
document.getElementById('btnaddTemaki').onclick = () => {
    if (countTemaki < 99) { countTemaki++; peso += 10; total++; updateDOM('numberTemaki', countTemaki); }
};
document.getElementById('btndimTemaki').onclick = () => {
    if (countTemaki > 0) { countTemaki--; peso -= 10; total--; updateDOM('numberTemaki', countTemaki); }
};
document.getElementById('resetTemaki').onclick = () => {
    peso -= (countTemaki * 10); total -= countTemaki; countTemaki = 0;
    updateDOM('numberTemaki', countTemaki);
};

// ==========================================
// 4. DOCES (Peso 1)
// ==========================================
document.getElementById('btnaddSweet').onclick = () => {
    if (countSweet < 999) { countSweet++; peso++; total++; updateDOM('numberSweet', countSweet); }
};
document.getElementById('btndimSweet').onclick = () => {
    if (countSweet > 0) { countSweet--; peso--; total--; updateDOM('numberSweet', countSweet); }
};
document.getElementById('resetSweet').onclick = () => {
    peso -= countSweet; total -= countSweet; countSweet = 0;
    updateDOM('numberSweet', countSweet);
};