
// NAVIGATION

const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        const sectionName = button.dataset.section;

        showSection(sectionName);

    });

});


function showSection(sectionName) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    navButtons.forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(sectionName).classList.add("active");

    const selectedButton =
        document.querySelector(`[data-section="${sectionName}"]`);

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ADD CUSTOMER

function addCustomer() {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();

    if (name === "" || phone === "" || email === "") {
        alert("Please enter all customer details.");
        return;
    }

    const customerList =
        document.getElementById("customerList");

    const customer = document.createElement("div");

    customer.className = "customer";

    customer.innerHTML = `
        <div>
            <h3>${name}</h3>
            <p>${phone}</p>
            <small>${email}</small>
        </div>

        <button onclick="deleteCustomer(this)">
            🗑️
        </button>
    `;

    customerList.appendChild(customer);

    document.getElementById("customerName").value = "";
    document.getElementById("customerPhone").value = "";
    document.getElementById("customerEmail").value = "";

    updateCustomerCount();

    alert("Customer added successfully!");
}


// DELETE CUSTOMER

function deleteCustomer(button) {

    if (confirm("Delete this customer?")) {

        button.parentElement.remove();

        updateCustomerCount();
    }
}


// UPDATE CUSTOMER COUNT

function updateCustomerCount() {

    const customers =
        document.querySelectorAll("#customerList .customer");

    document.getElementById("customerCount").textContent =
        customers.length + 46;
}


// ADD PRODUCT

function addProduct() {

    const name =
        document.getElementById("productName").value.trim();

    const stock =
        Number(document.getElementById("productStock").value);

    const price =
        Number(document.getElementById("productPrice").value);

    if (name === "" || stock < 0 || price < 0) {

        alert("Please enter valid product details.");

        return;
    }

    const status =
        stock <= 10 ? "Low Stock" : "Available";

    const statusClass =
        stock <= 10 ? "stock-low" : "stock-good";

    const inventoryList =
        document.getElementById("inventoryList");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>

        <td>${stock}</td>

        <td>₹${price.toLocaleString("en-IN")}</td>

        <td class="${statusClass}">
            ${status}
        </td>

        <td>
            <button onclick="deleteProduct(this)">
                🗑️
            </button>
        </td>
    `;

    inventoryList.appendChild(row);

    document.getElementById("productName").value = "";
    document.getElementById("productStock").value = "";
    document.getElementById("productPrice").value = "";

    alert("Product added successfully!");
}


// DELETE PRODUCT

function deleteProduct(button) {

    if (confirm("Delete this product?")) {
        button.closest("tr").remove();
    }
}