
const orders = [
    {
        id: "MT1001",
        customer: "Amit Patil",
        earning: 200
    },
    {
        id: "MT1002",
        customer: "Priya Deshmukh",
        earning: 400
    },
    {
        id: "MT1003",
        customer: "Rohit Sharma",
        earning: 250
    }
];

const ordersContainer = document.getElementById("ordersContainer");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

function updateDashboard() {
    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("pendingOrders").textContent = 0;

    document.getElementById("completedOrders").textContent =
        orders.length;

    const totalEarnings = orders.reduce(function (total, order) {
        return total + order.earning;
    }, 0);

    document.getElementById("totalEarnings").textContent =
        "₹" + totalEarnings.toLocaleString("en-IN");
}

function renderOrders() {
    ordersContainer.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredOrders = orders.filter(function (order) {
        return order.customer.toLowerCase().includes(searchText);
    });

    filteredOrders.forEach(function (order) {
        const orderCard = document.createElement("div");
        orderCard.className = "order-card";

        const customerName = document.createElement("h3");
        customerName.textContent = order.customer;

        const earning = document.createElement("p");
        earning.innerHTML = "<strong>Your Earnings:</strong> ₹" +
            order.earning.toLocaleString("en-IN");

        orderCard.append(customerName, earning);
        ordersContainer.appendChild(orderCard);
    });

    document.getElementById("orderCount").textContent =
        filteredOrders.length + (filteredOrders.length === 1 ? " Order" : " Orders");

    document.getElementById("emptyMessage").hidden =
        filteredOrders.length !== 0;
}

searchInput.addEventListener("input", renderOrders);

statusFilter.addEventListener("change", function () {
    statusFilter.value = "All";
    renderOrders();
});

updateDashboard();
renderOrders();
