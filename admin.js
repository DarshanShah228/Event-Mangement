function checkAdminAuth() {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "admin-login.html";
        return false;
    }
    return true;
}

function getBookings() {
    return JSON.parse(localStorage.getItem("bookings")) || [];
}

function saveBookings(bookings) {
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || {};
}

function getContacts() {
    return JSON.parse(localStorage.getItem("contacts")) || [];
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function getStatusBadge(status) {
    const s = status || "Pending";
    const cls = s === "Accepted" ? "badge-accepted" : s === "Rejected" ? "badge-rejected" : "badge-pending";
    return `<span class="badge ${cls}">${s}</span>`;
}

function loadDashboardStats() {
    const bookings = getBookings();
    const users = getUsers();
    const contacts = getContacts();

    const total = bookings.length;
    const pending = bookings.filter(b => !b.status || b.status === "Pending").length;
    const accepted = bookings.filter(b => b.status === "Accepted").length;
    const rejected = bookings.filter(b => b.status === "Rejected").length;

    document.getElementById("totalBookings").textContent = total;
    document.getElementById("pendingBookings").textContent = pending;
    document.getElementById("acceptedBookings").textContent = accepted;
    document.getElementById("rejectedBookings").textContent = rejected;
    document.getElementById("totalUsers").textContent = Object.keys(users).length;
    document.getElementById("totalContacts").textContent = contacts.length;
}

function loadBookingsTable(filter = "all", search = "") {
    const allBookings = getBookings();
    const table = document.getElementById("bookingTable");
    table.innerHTML = "";

    let bookings = allBookings.map((b, origIndex) => ({ ...b, origIndex }));

    if (filter !== "all") {
        bookings = bookings.filter(b => (b.status || "Pending") === filter);
    }

    if (search.trim()) {
        const q = search.toLowerCase();
        bookings = bookings.filter(b =>
            (b.name || "").toLowerCase().includes(q) ||
            (b.email || "").toLowerCase().includes(q) ||
            (b.eventType || "").toLowerCase().includes(q)
        );
    }

    if (bookings.length === 0) {
        table.innerHTML = `<tr><td colspan="8" class="text-center text-muted py-4">No bookings found</td></tr>`;
        return;
    }

    bookings.forEach((b) => {
        const index = b.origIndex;
        const status = b.status || "Pending";
        let actions = "";

        if (status === "Pending") {
            actions = `<button class="btn btn-success btn-sm mr-1" onclick="acceptBooking(${index})">Accept</button>
                       <button class="btn btn-warning btn-sm mr-1" onclick="rejectBooking(${index})">Reject</button>
                       <button class="btn btn-danger btn-sm" onclick="deleteBooking(${index})">Delete</button>`;
        } else if (status === "Accepted") {
            actions = `<button class="btn btn-warning btn-sm mr-1" onclick="rejectBooking(${index})">Reject</button>
                       <button class="btn btn-danger btn-sm" onclick="deleteBooking(${index})">Delete</button>`;
        } else if (status === "Rejected") {
            actions = `<button class="btn btn-success btn-sm mr-1" onclick="acceptBooking(${index})">Accept</button>
                       <button class="btn btn-danger btn-sm" onclick="deleteBooking(${index})">Delete</button>`;
        }

        table.innerHTML += `
            <tr>
                <td>${b.name || "-"}</td>
                <td>${b.email || "-"}</td>
                <td>${b.phone || "-"}</td>
                <td>${b.eventType || "-"}</td>
                <td>${formatDate(b.date)}</td>
                <td>${b.message || "-"}</td>
                <td>${getStatusBadge(b.status)}</td>
                <td>${actions}</td>
            </tr>`;
    });
}

function acceptBooking(index) {
    const bookings = getBookings();
    if (bookings[index]) {
        bookings[index].status = "Accepted";
        saveBookings(bookings);
        refreshAdminData();
    }
}

function rejectBooking(index) {
    const bookings = getBookings();
    if (bookings[index]) {
        bookings[index].status = "Rejected";
        saveBookings(bookings);
        refreshAdminData();
    }
}

function deleteBooking(index) {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    const bookings = getBookings();
    if (bookings[index] !== undefined) {
        bookings.splice(index, 1);
        saveBookings(bookings);
        refreshAdminData();
    }
}

function loadUsersTable() {
    const users = getUsers();
    const table = document.getElementById("usersTable");
    table.innerHTML = "";

    const usernames = Object.keys(users);

    if (usernames.length === 0) {
        table.innerHTML = `<tr><td colspan="3" class="text-center text-muted py-4">No registered users</td></tr>`;
        return;
    }

    usernames.forEach((username, index) => {
        table.innerHTML += `
            <tr>
                <td>${username}</td>
                <td>••••••</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deleteUser(${index})">Delete</button>
                </td>
            </tr>`;
    });
}

function deleteUser(index) {
    const users = getUsers();
    const usernames = Object.keys(users);
    const username = usernames[index];
    if (!username) return;
    if (!confirm(`Delete user "${username}"?`)) return;
    delete users[username];
    localStorage.setItem("users", JSON.stringify(users));
    refreshAdminData();
}

function loadContactsTable() {
    const contacts = getContacts();
    const table = document.getElementById("contactsTable");
    table.innerHTML = "";

    if (contacts.length === 0) {
        table.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No contact messages yet</td></tr>`;
        return;
    }

    contacts.forEach((c, index) => {
        table.innerHTML += `
            <tr>
                <td>${c.name || "-"}</td>
                <td>${c.phone || "-"}</td>
                <td>${c.email || "-"}</td>
                <td>${c.message || "-"}</td>
                <td>${formatDate(c.date)}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deleteContact(${index})">Delete</button>
                </td>
            </tr>`;
    });
}

function deleteContact(index) {
    if (!confirm("Delete this contact message?")) return;
    const contacts = getContacts();
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    refreshAdminData();
}

function refreshAdminData() {
    loadDashboardStats();
    const filter = document.getElementById("bookingFilter")?.value || "all";
    const search = document.getElementById("bookingSearch")?.value || "";
    loadBookingsTable(filter, search);
    loadUsersTable();
    loadContactsTable();
}

function showSection(sectionId) {
    document.querySelectorAll(".admin-section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".admin-nav-link").forEach(l => l.classList.remove("active"));

    document.getElementById(sectionId).classList.add("active");
    document.querySelector(`[data-section="${sectionId}"]`).classList.add("active");

    const titles = {
        dashboard: "Dashboard",
        bookings: "Bookings Management",
        users: "Users Management",
        contacts: "Contact Messages"
    };
    document.getElementById("pageTitle").textContent = titles[sectionId] || "Admin Panel";

    document.getElementById("adminSidebar").classList.remove("open");
}

function adminLogout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}

function initAdminPanel() {
    if (!checkAdminAuth()) return;

    document.querySelectorAll(".admin-nav-link").forEach(link => {
        link.addEventListener("click", function () {
            showSection(this.dataset.section);
        });
    });

    document.getElementById("logoutBtn").addEventListener("click", adminLogout);

    document.getElementById("bookingFilter").addEventListener("change", function () {
        loadBookingsTable(this.value, document.getElementById("bookingSearch").value);
    });

    document.getElementById("bookingSearch").addEventListener("input", function () {
        loadBookingsTable(document.getElementById("bookingFilter").value, this.value);
    });

    document.getElementById("sidebarToggle").addEventListener("click", function () {
        document.getElementById("adminSidebar").classList.toggle("open");
    });

    refreshAdminData();
}

document.addEventListener("DOMContentLoaded", initAdminPanel);
