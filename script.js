// Selectors
const balanceDisplay = document.getElementById('balance');
const totalIncomeDisplay = document.getElementById('total-income');
const totalExpensesDisplay = document.getElementById('total-expenses');
const initialBalanceInput = document.getElementById('initial-balance');
const setBalanceButton = document.getElementById('set-balance');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const form = document.querySelector('.form');
const transactionsList = document.getElementById('transactions');

// Storage
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let initialBalance = parseFloat(localStorage.getItem('initialBalance')) || 0;

if(initialBalanceInput) initialBalanceInput.value = initialBalance || '';

function updateDisplays() {
    const income = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0);
    const currentBalance = initialBalance + income + expenses;

    balanceDisplay.textContent = currentBalance.toFixed(2);
    totalIncomeDisplay.textContent = income.toFixed(2);
    totalExpensesDisplay.textContent = Math.abs(expenses).toFixed(2);

    balanceDisplay.style.color = currentBalance >= 0 ? '#2ecc71' : '#e74c3c';

    renderTransactions();
    saveToLocalStorage();
}

function renderTransactions() {
    transactionsList.innerHTML = '';
    // Showing only the last 7 transactions on the home page to keep it clean
    const recentTransactions = transactions.slice(-7).reverse();
    
    recentTransactions.forEach((t) => {
        const li = document.createElement('li');
        li.className = t.amount > 0 ? 'transaction transaction--income' : 'transaction transaction--expense';
        li.innerHTML = `
            <span class="transaction__text">${t.description}</span>
            <span class="transaction__amount">${t.amount > 0 ? '+' : ''}${t.amount.toFixed(2)}</span>
        `;
        transactionsList.appendChild(li);
    });
}

function setInitialBalance() {
    initialBalance = parseFloat(initialBalanceInput.value) || 0;
    updateDisplays();
}

function addTransaction(event) {
    event.preventDefault();
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);

    if (!description || isNaN(amount)) {
        alert('Enter a valid description and amount.');
        return;
    }

    // Capturing Date and Time
    const now = new Date();
    const newTransaction = {
        id: Date.now(),
        description,
        amount,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    transactions.push(newTransaction);
    descriptionInput.value = '';
    amountInput.value = '';
    updateDisplays();
}

function saveToLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('initialBalance', initialBalance);
}

setBalanceButton.addEventListener('click', setInitialBalance);
form.addEventListener('submit', addTransaction);

updateDisplays();