let button = document.querySelector("button");
let descriptionInput = document.querySelector("#description");
let amountInput = document.querySelector("#amount");
let typeInput = document.querySelector("#type");
let categoryInput = document.querySelector("#category");
let dateInput = document.querySelector("#date");
let totalIncome = document.querySelector("#total-income");
let totalExpenses = document.querySelector("#total-expenses");
let balance = document.querySelector("#balance");
let emptyState = document.querySelector("#empty-state");
let transactionList = document.querySelector("#transaction-list");
let form = document.querySelector("#transaction-form");
let submitButton = form.querySelector('button[type="submit"]');
let themeToggle = document.querySelector("#theme-toggle");

let transactions = JSON.parse(localStorage.getItem("transactions")) || []; //array
let income;
let expenses;
let editingId = null;

// after each transcation saved the card s have to be updated
function updateSummary() {
    income = 0;

    expenses = 0;
    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === "income") {
            income += transactions[i].amount;
        } else {
            expenses += transactions[i].amount;
        }
    }

    let currentBalance = income - expenses;

    totalIncome.textContent = "₹" + income;
    totalExpenses.textContent = "₹" + expenses;
    balance.textContent = "₹" + currentBalance;
}
//display
function displayTransaction(transaction) {
    let listItem = document.createElement("li");
    let transactionInfo = document.createElement("div");
    let description = document.createElement("h3");
    let details = document.createElement("p");
    let amount = document.createElement("span");
    transactionInfo.className = "transaction-info";
    description.className = "transaction-description";
    details.className = "transaction-meta";
    amount.className = "transaction-amount";
    /* li (transaction row)
       │
       ├── div (transactionInfo)
       │   ├── h3 (description)
       │   └── p (category + date)
       │
       ├── span (amount)
       │
       └── button (Delete)
    */
    let { description: transactionDescription } = transaction;
    description.textContent = transactionDescription;

    details.textContent =
        transaction.category + " | " + transaction.date;

    amount.textContent =
        (transaction.type === "income" ? "+ " : "- ") +
        "₹" + transaction.amount;
    transactionInfo.appendChild(description);
    transactionInfo.appendChild(details);

    listItem.appendChild(transactionInfo);
    listItem.appendChild(amount);



    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.innerHTML = "🗑";

    let editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.className = "edit-button";
    editButton.innerHTML = "✎";


    listItem.appendChild(editButton);
    editButton.onclick = function () {
        descriptionInput.value = transaction.description;
        amountInput.value = transaction.amount;
        typeInput.value = transaction.type;
        categoryInput.value = transaction.category;
        dateInput.value = transaction.date;

        editingId = transaction.id;
        submitButton.textContent = "Update Transaction";
    };
    listItem.appendChild(deleteButton);
    transactionList.appendChild(listItem);
    emptyState.style.display = "none";

    deleteButton.onclick = function () {
        transactions = transactions.filter((item) => {
            return item.id !== transaction.id;
        });

        saveTransactions();
        updateSummary();
        listItem.remove();

        if (transactions.length === 0) {
            emptyState.style.display = "block";
        }
    };
}//end of dispaly
//to store the object in string type on local storage , as soon as we refresh the array is empty (let transactions = [];)
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}
//whats all have to be done as soon as the form is submitted
form.onsubmit = function (event) {
    event.preventDefault();
    if (descriptionInput.value.trim() === "") {
        alert("Please enter a valid description.");
        return;
    }
    if (Number(amountInput.value) <= 0) {
        alert("Amount must be greater than zero.");
        return;
    }
    let transaction = {
        id: Date.now(),// it generates the millisecond from jan 1 1970
        description: descriptionInput.value,
        amount: Number(amountInput.value),
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    };

    console.log(transaction);
    if (editingId === null) {
        transactions.push(transaction);
    } else {
        let index = transactions.findIndex((item) => {
            return item.id === editingId;
        });

        transactions[index] = transaction;
        editingId = null;
    }
    saveTransactions();
    emptyState.style.display = "none";
    updateSummary();
    transactionList.innerHTML = "";

    for (let i = 0; i < transactions.length; i++) {
        displayTransaction(transactions[i]);
    }



    document.querySelector("#transaction-form").reset();
    editingId = null;
    submitButton.textContent = "Add Transaction";
};//end of submit
//to dynamically recreate rows for stored transaction in local storage while revisiting the website
for (let i = 0; i < transactions.length; i++) {
    displayTransaction(transactions[i]);
}

updateSummary();
themeToggle.onclick = function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
};
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
}