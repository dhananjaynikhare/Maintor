
let services = [
    {
        id: 1,
        name: "Basic Car Wash",
        category: "Exterior Wash",
        price: 299,
        duration: "30 min",
        status: "Available"
    },
    {
        id: 2,
        name: "Premium Car Wash",
        category: "Full Car Wash",
        price: 599,
        duration: "60 min",
        status: "Available"
    },
    {
        id: 3,
        name: "Interior Cleaning",
        category: "Interior Care",
        price: 399,
        duration: "45 min",
        status: "Unavailable"
    },
    {
        id: 4,
        name: "Car Detailing",
        category: "Premium Care",
        price: 1499,
        duration: "120 min",
        status: "Available"
    }
];

let editingId = null;

const serviceTable = document.getElementById("serviceTable");
const serviceModal = document.getElementById("serviceModal");
const serviceForm = document.getElementById("serviceForm");
const searchInput = document.getElementById("searchInput");

function displayServices(list = services) {
    serviceTable.innerHTML = "";

    document.getElementById("totalServices").textContent =
        services.length;

    document.getElementById("availableServices").textContent =
        services.filter(function (service) {
            return service.status === "Available";
        }).length;

    document.getElementById("unavailableServices").textContent =
        services.filter(function (service) {
            return service.status === "Unavailable";
        }).length;

    document.getElementById("emptyMessage").hidden = list.length > 0;

    list.forEach(function (service) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.className = "service-name";
        nameCell.textContent = service.name;

        const categoryCell = document.createElement("td");
        categoryCell.className = "category-text";
        categoryCell.textContent = service.category;

        const priceCell = document.createElement("td");
        priceCell.textContent = "₹" + service.price;

        const durationCell = document.createElement("td");
        durationCell.textContent = service.duration;

        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");
        statusBadge.className =
            "status " + service.status.toLowerCase();
        statusBadge.textContent = service.status;
        statusCell.appendChild(statusBadge);

        const actionsCell = document.createElement("td");
        const actions = document.createElement("div");
        actions.className = "action-buttons";

        const editButton = document.createElement("button");
        editButton.className = "btn-edit";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", function () {
            editService(service.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn-delete";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function () {
            deleteService(service.id);
        });

        const toggleButton = document.createElement("button");
        toggleButton.className = "btn-toggle";
        toggleButton.textContent =
            service.status === "Available" ? "Disable" : "Enable";
        toggleButton.addEventListener("click", function () {
            toggleStatus(service.id);
        });

        actions.append(editButton, deleteButton, toggleButton);
        actionsCell.appendChild(actions);

        row.append(
            nameCell,
            categoryCell,
            priceCell,
            durationCell,
            statusCell,
            actionsCell
        );

        serviceTable.appendChild(row);
    });
}

function openForm() {
    editingId = null;
    serviceForm.reset();

    document.getElementById("formTitle").textContent =
        "Add New Service";
    document.getElementById("saveButton").textContent =
        "Add Service";
    document.getElementById("status").value = "Available";

    serviceModal.classList.add("show");
}

function closeForm() {
    serviceModal.classList.remove("show");
    serviceForm.reset();
    editingId = null;
}

function editService(id) {
    const service = services.find(function (item) {
        return item.id === id;
    });

    if (!service) return;

    editingId = id;

    document.getElementById("serviceName").value = service.name;
    document.getElementById("category").value = service.category;
    document.getElementById("price").value = service.price;
    document.getElementById("duration").value = service.duration;
    document.getElementById("status").value = service.status;

    document.getElementById("formTitle").textContent =
        "Edit Service";
    document.getElementById("saveButton").textContent =
        "Update Service";

    serviceModal.classList.add("show");
}

serviceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("serviceName").value.trim();
    const category = document.getElementById("category").value;
    const price = Number(document.getElementById("price").value);
    const duration = document.getElementById("duration").value.trim();
    const status = document.getElementById("status").value;

    if (!name || !duration || !Number.isFinite(price) || price <= 0) {
        alert("Please enter valid service details.");
        return;
    }

    const serviceData = {
        name: name,
        category: category,
        price: price,
        duration: duration,
        status: status
    };

    if (editingId !== null) {
        services = services.map(function (service) {
            if (service.id === editingId) {
                return { ...service, ...serviceData };
            }

            return service;
        });
    } else {
        services.push({
            id: Date.now(),
            ...serviceData
        });
    }

    closeForm();
    displayServices();
    searchInput.dispatchEvent(new Event("input"));
});

function deleteService(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this service?"
    );

    if (!confirmed) return;

    services = services.filter(function (service) {
        return service.id !== id;
    });

    displayServices();
    searchInput.dispatchEvent(new Event("input"));
}

function toggleStatus(id) {
    services = services.map(function (service) {
        if (service.id === id) {
            return {
                ...service,
                status: service.status === "Available"
                    ? "Unavailable"
                    : "Available"
            };
        }

        return service;
    });

    displayServices();
    searchInput.dispatchEvent(new Event("input"));
}

searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase().trim();

    const filtered = services.filter(function (service) {
        return service.name.toLowerCase().includes(query) ||
            service.category.toLowerCase().includes(query);
    });

    displayServices(filtered);
});

serviceModal.addEventListener("click", function (event) {
    if (event.target === serviceModal) {
        closeForm();
    }
});

displayServices();
