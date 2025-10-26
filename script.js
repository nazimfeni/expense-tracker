let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Ensure amounts are numbers
expenses = expenses.map((exp) => ({
  title: exp.title,
  amount: parseFloat(exp.amount) || 0,
  date: exp.date,
}));

let editIndex = null;

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("add-btn");
const cancelBtn = document.getElementById("cancel-btn");
const tableBody = document.querySelector("#expense-table tbody");
const totalEl = document.getElementById("total");

// Render expenses
function renderExpenses() {
  tableBody.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${exp.title}</td>
      <td>${exp.amount.toFixed(2)} ৳</td>
      <td>${exp.date}</td>
      <td>
        <button class="edit-btn">✏️</button>
        <button class="delete-btn">🗑️</button>
      </td>
    `;

    // Edit button
    row.querySelector(".edit-btn").addEventListener("click", () => {
      editExpense(index);
    });

    // Delete button
    row.querySelector(".delete-btn").addEventListener("click", () => {
      deleteExpense(index);
    });

    tableBody.appendChild(row);
  });

  totalEl.textContent = total.toFixed(2);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add or Save Expense
addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const date = dateInput.value;

  if (!title || isNaN(amount) || !date) {
    alert("Please fill all fields correctly!");
    return;
  }

  if (editIndex !== null) {
    expenses[editIndex] = { title, amount, date };
    console.log(expenses[editIndex]);
    editIndex = null;
    addBtn.textContent = "Add Expense";
    cancelBtn.style.display = "none";
  } else {
    expenses.push({ title, amount, date });
  }

  renderExpenses();

  titleInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
});

// Edit Expense
function editExpense(index) {
  const exp = expenses[index];
  titleInput.value = exp.title;
  amountInput.value = exp.amount;
  dateInput.value = exp.date;

  editIndex = index;
  addBtn.textContent = "Save Expense";
  cancelBtn.style.display = "inline-block";
}

// Delete Expense
function deleteExpense(index) {
  if (confirm("Delete this expense?")) {
    expenses.splice(index, 1);
    renderExpenses();
    if (editIndex === index) cancelEdit();
  }
}

// Cancel Edit
cancelBtn.addEventListener("click", cancelEdit);
function cancelEdit() {
  editIndex = null;
  titleInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
  addBtn.textContent = "Add Expense";
  cancelBtn.style.display = "none";
}

// Initial render
renderExpenses();
