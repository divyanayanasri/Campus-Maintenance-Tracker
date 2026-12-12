
const requestForm = document.getElementById("requestForm");
const requestTable = document.getElementById("requestTable");

const requestModal = document.getElementById("requestModal");
const statusModal = document.getElementById("statusModal");

const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

let allRequests = [];
let selectedStatus = "all";
let selectedRequestId = null;


// SHOW MESSAGE
function showMessage(text, type = "success") {
    message.textContent = text;
    message.className = `page-message ${type}`;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// OPEN AND CLOSE MODALS
function openRequestModal() {
    requestModal.classList.add("show");
}

function closeRequestModal() {
    requestModal.classList.remove("show");
}

function closeStatusModal() {
    statusModal.classList.remove("show");
}

document.getElementById("newRequestBtn")
    .addEventListener("click", openRequestModal);

document.getElementById("newRequestNav")
    .addEventListener("click", openRequestModal);

document.getElementById("closeRequestModal")
    .addEventListener("click", closeRequestModal);

document.getElementById("cancelRequest")
    .addEventListener("click", closeRequestModal);

document.getElementById("closeStatusModal")
    .addEventListener("click", closeStatusModal);

document.getElementById("cancelStatus")
    .addEventListener("click", closeStatusModal);


// CLOSE MODAL WHEN CLICKING OUTSIDE
requestModal.addEventListener("click", function(event) {
    if (event.target === requestModal) {
        closeRequestModal();
    }
});

statusModal.addEventListener("click", function(event) {
    if (event.target === statusModal) {
        closeStatusModal();
    }
});


// GET ALL REQUESTS FROM FLASK API
async function loadRequests() {

    try {

        const response = await fetch("/requests");

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to load requests");
        }

        allRequests = data;

        updateDashboard();
        displayRequests();

    } catch (error) {
        showMessage(error.message, "error");
    }
}


// UPDATE DASHBOARD COUNTS
function updateDashboard() {

    const total = allRequests.length;

    const open = allRequests.filter(
        request => request.status === "open"
    ).length;

    const progress = allRequests.filter(
        request => request.status === "in_progress"
    ).length;

    const resolved = allRequests.filter(
        request => request.status === "resolved"
    ).length;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("openCount").textContent = open;
    document.getElementById("progressCount").textContent = progress;
    document.getElementById("resolvedCount").textContent = resolved;

    // Calculate dashboard progress bars
    function percentage(value) {
        return total === 0 ? 0 : (value / total) * 100;
    }

    document.getElementById("totalBar").style.width =
        total > 0 ? "100%" : "0%";

    document.getElementById("openBar").style.width =
        percentage(open) + "%";

    document.getElementById("progressBar").style.width =
        percentage(progress) + "%";

    document.getElementById("resolvedBar").style.width =
        percentage(resolved) + "%";
}


// DISPLAY REQUESTS IN TABLE
function displayRequests() {

    requestTable.replaceChildren();

    const emptyMessage = document.getElementById("emptyMessage");

    const searchText = searchInput.value.toLowerCase().trim();

    // Apply status filter and search
    const filteredRequests = allRequests.filter(request => {

        const matchesStatus =
            selectedStatus === "all" ||
            request.status === selectedStatus;

        const matchesSearch =
            String(request.request_id).includes(searchText) ||
            request.location.toLowerCase().includes(searchText) ||
            request.description.toLowerCase().includes(searchText);

        return matchesStatus && matchesSearch;
    });

    if (filteredRequests.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    // Show latest requests first
    filteredRequests.slice().reverse().forEach(request => {

        const row = document.createElement("tr");

        // Request ID
        const idCell = document.createElement("td");
        idCell.textContent = "#" + request.request_id;
        row.appendChild(idCell);

        // Location
        const locationCell = document.createElement("td");
        locationCell.textContent = request.location;
        row.appendChild(locationCell);

        // Description
        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = request.description;
        row.appendChild(descriptionCell);

        // Status badge
        const statusCell = document.createElement("td");

        const badge = document.createElement("span");

        badge.className = `status-badge status-${request.status}`;

        badge.textContent = request.status.replace("_", " ");

        statusCell.appendChild(badge);
        row.appendChild(statusCell);

        // Update button
        const actionCell = document.createElement("td");

        const updateButton = document.createElement("button");

        updateButton.textContent = "Update status";
        updateButton.className = "update-btn";

        updateButton.addEventListener("click", function() {
            openStatusModal(request);
        });

        actionCell.appendChild(updateButton);
        row.appendChild(actionCell);

        requestTable.appendChild(row);
    });
}


// OPEN STATUS UPDATE MODAL
function openStatusModal(request) {

    selectedRequestId = request.request_id;

    document.getElementById("statusRequestInfo").textContent =
        `Request #${request.request_id} - ${request.location}`;

    document.getElementById("newStatus").value = request.status;

    statusModal.classList.add("show");
}


// SUBMIT NEW COMPLAINT
requestForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const location = document.getElementById("location").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!location || !description) {
        alert("Please enter both location and description.");
        return;
    }

    const data = {
        location: location,
        description: description
    };

    try {

        const response = await fetch("/requests", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to submit request");
        }

        closeRequestModal();

        requestForm.reset();

        selectedStatus = "all";
        updateActiveFilter();

        await loadRequests();

        showMessage(
            `Request #${result.request_id} submitted successfully!`
        );

    } catch (error) {
        showMessage(error.message, "error");
    }
});


// UPDATE REQUEST STATUS
document.getElementById("statusForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        if (selectedRequestId === null) {
            return;
        }

        const newStatus = document.getElementById("newStatus").value;

        try {

            const response = await fetch(
                `/requests/${selectedRequestId}/status`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Unable to update status");
            }

            closeStatusModal();

            await loadRequests();

            showMessage(
                `Request #${selectedRequestId} updated successfully!`
            );

            selectedRequestId = null;

        } catch (error) {
            showMessage(error.message, "error");
        }
    });


// FILTER BUTTONS
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedStatus = this.dataset.status;

        updateActiveFilter();

        displayRequests();
    });
});


// UPDATE ACTIVE FILTER DESIGN
function updateActiveFilter() {

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.status === selectedStatus
        );

    });
}


// SEARCH REQUESTS
searchInput.addEventListener("input", displayRequests);


// REFRESH REQUESTS
document.getElementById("requestsNav")
    .addEventListener("click", function() {
        selectedStatus = "all";
        updateActiveFilter();
        loadRequests();
    });

document.getElementById("refreshBtn")?.addEventListener(
    "click",
    loadRequests
);


// SIDEBAR NAVIGATION
const navLinks = document.querySelectorAll(
    ".sidebar-nav .nav-link"
);

navLinks.forEach(link => {

    link.addEventListener("click", function() {

        if (this.id === "newRequestNav") {
            return;
        }

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");
    });
});


// LOAD DATA WHEN PAGE OPENS
loadRequests();
