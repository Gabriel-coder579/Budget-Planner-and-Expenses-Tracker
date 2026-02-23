
const historyList = document.getElementById('history-list');
const clearBtn = document.getElementById('clear-history');

function loadHistory() {
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    historyList.innerHTML = transactions.length === 0 ? '<p style="text-align:center">No transactions found.</p>' : '';

    // Showing newest transactions at the top
    [...transactions].reverse().forEach((t) => {
        const isExpense = t.amount < 0;
        const li = document.createElement('li');
        li.className = `transaction ${isExpense ? 'transaction--expense' : 'transaction--income'}`;
        
        li.innerHTML = `
            <div style="display:flex; flex-direction:column">
                <span class="transaction__text"><strong>${t.description}</strong></span>
                <small style="color: #888; font-size: 10px;">${t.date} | ${t.time}</small>
            </div>
            <span class="transaction__amount">${t.amount > 0 ? '+' : ''}${t.amount.toFixed(2)}</span>
            <button class="transaction__btn" onclick="deleteHistoryItem(${t.id})">X</button>
        `;
        historyList.appendChild(li);
    });
}

function deleteHistoryItem(id) {
    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    transactions = transactions.filter(t => t.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    loadHistory();
}

clearBtn.addEventListener('click', () => {
    if(confirm("Are you sure you want to wipe all history?")) {
        localStorage.setItem('transactions', JSON.stringify([]));
        loadHistory();
    }
});

loadHistory();