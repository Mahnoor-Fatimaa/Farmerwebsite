// ===== Admin Dashboard JS =====

// Load items from localStorage
let items = JSON.parse(localStorage.getItem("marketItems")) || [];

// DOM Elements
const form = document.getElementById("itemForm");
const nameInput = document.getElementById("itemName");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const tableBody = document.querySelector("#itemsTable tbody");
const totalItemsEl = document.getElementById("totalItems");
const averagePriceEl = document.getElementById("averagePrice");

// ===== Render Table =====
function renderTable() {
  tableBody.innerHTML = "";

  items.forEach((item, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.price}</td>
      <td>
        <button class="action-btn edit" onclick="editItem(${index})">Edit</button>
        <button class="action-btn delete" onclick="deleteItem(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  updateStats();
}

// ===== Add or Update Item =====
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const category = categoryInput.value.trim();
  const price = parseFloat(priceInput.value.trim());

  if (!name || !category || isNaN(price)) {
    alert("Please fill all fields correctly.");
    return;
  }

  const existingIndex = items.findIndex(
    (i) => i.name.toLowerCase() === name.toLowerCase()
  );

  if (existingIndex >= 0) {
    // Update
    items[existingIndex] = { name, category, price };
    alert("Item updated successfully!");
  } else {
    // Add new
    items.push({ name, category, price });
    alert("Item added successfully!");
  }

  saveItems();
  renderTable();
  form.reset();
});

// ===== Edit Item =====
function editItem(index) {
  const item = items[index];
  nameInput.value = item.name;
  categoryInput.value = item.category;
  priceInput.value = item.price;
}

// ===== Delete Item =====
function deleteItem(index) {
  if (confirm("Are you sure you want to delete this item?")) {
    items.splice(index, 1);
    saveItems();
    renderTable();
  }
}

// ===== Save to LocalStorage =====
function saveItems() {
  localStorage.setItem("marketItems", JSON.stringify(items));
}

// ===== Update Stats =====
function updateStats() {
  totalItemsEl.textContent = items.length;

  if (items.length > 0) {
    const avg =
      items.reduce((sum, i) => sum + Number(i.price), 0) / items.length;
    averagePriceEl.textContent = avg.toFixed(2);
  } else {
    averagePriceEl.textContent = "0";
  }
}

// ===== Initial Render =====
renderTable();
