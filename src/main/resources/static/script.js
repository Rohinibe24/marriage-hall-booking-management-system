
// ==========================================
// MARRIAGE HALL BOOKING MANAGEMENT SYSTEM
// ==========================================

const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");
const eventDateInput = document.getElementById("eventDate");

const bookingsTableBody = document.getElementById("bookingsTableBody");
const bookingListMessage = document.getElementById("bookingListMessage");

const customerNameInput = document.getElementById("customerName");
const hallNameInput = document.getElementById("hallName");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

let editingBookingId = null;


// ==========================================
// SET MINIMUM EVENT DATE TO TOMORROW
// ==========================================

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

const year = tomorrow.getFullYear();
const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
const day = String(tomorrow.getDate()).padStart(2, "0");

eventDateInput.min = `${year}-${month}-${day}`;


// ==========================================
// CUSTOMER NAME VALIDATION
// Only English letters are allowed
// ==========================================

customerNameInput.addEventListener("input", function () {

    const originalValue = this.value;

    // Remove numbers, spaces and special characters
    this.value = originalValue.replace(/[^a-zA-Z]/g, "");

    if (originalValue !== this.value) {
        message.style.color = "red";
        message.textContent =
            "Only uppercase and lowercase letters are allowed in Customer Name.";
    } else {
        message.textContent = "";
    }

});


// ==========================================
// GET BOOKING FORM DATA
// ==========================================

function getBookingData() {

    return {
        customerName: customerNameInput.value.trim(),
        hallName: hallNameInput.value,
        eventDate: eventDateInput.value,
        hallCapacity: Number(document.getElementById("hallCapacity").value),
        rentAmount: Number(document.getElementById("rentAmount").value),
        bookingStatus: document.getElementById("bookingStatus").value
    };

}


// ==========================================
// VALIDATE BOOKING DATA
// ==========================================

function validateBooking(data) {

    if (!/^[a-zA-Z]+$/.test(data.customerName)) {
        message.style.color = "red";
        message.textContent =
            "Customer Name must contain only uppercase and lowercase letters.";
        return false;
    }

    if (!data.hallName || !data.eventDate || !data.bookingStatus) {
        message.style.color = "red";
        message.textContent = "Please fill in all required fields.";
        return false;
    }

    if (data.hallCapacity <= 50) {
        message.style.color = "red";
        message.textContent = "Hall capacity must be greater than 50.";
        return false;
    }

    if (data.rentAmount <= 0) {
        message.style.color = "red";
        message.textContent = "Rent amount must be greater than zero.";
        return false;
    }

    return true;

}


// ==========================================
// RESET FORM TO CREATE MODE
// ==========================================

function resetBookingForm() {

    bookingForm.reset();

    editingBookingId = null;

    submitBtn.style.display = "inline-block";
    updateBtn.style.display = "none";
    cancelEditBtn.style.display = "none";

    message.textContent = "";

    eventDateInput.min = `${year}-${month}-${day}`;

}


// ==========================================
// CREATE NEW BOOKING
// ==========================================

bookingForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const bookingData = getBookingData();

    if (!validateBooking(bookingData)) {
        return;
    }

    message.style.color = "#174d35";
    message.textContent = "Saving booking...";

    try {

        const response = await fetch("/api/v1/hall-bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                result.error || result.message || "Unable to create booking."
            );
        }

        message.style.color = "green";
        message.textContent =
            "Booking created successfully! Booking ID: " + result.bookingID;

        bookingForm.reset();
        eventDateInput.min = `${year}-${month}-${day}`;

        await loadBookings();

    } catch (error) {

        message.style.color = "red";
        message.textContent = "Error: " + error.message;

    }

});


// ==========================================
// LOAD ALL BOOKINGS
// ==========================================

async function loadBookings() {

    bookingListMessage.textContent = "Loading bookings...";

    try {

        const response = await fetch("/api/v1/hall-bookings");

        if (!response.ok) {
            throw new Error("Unable to load bookings.");
        }

        const bookings = await response.json();

        bookingsTableBody.innerHTML = "";

        if (bookings.length === 0) {
            bookingListMessage.textContent = "No bookings available.";
            return;
        }

        bookingListMessage.textContent = "";

        bookings.forEach(function (booking) {

            const row = document.createElement("tr");

            const values = [
                booking.bookingID,
                booking.customerName,
                booking.hallName,
                booking.eventDate,
                booking.hallCapacity,
                "₹" + Number(booking.rentAmount).toLocaleString("en-IN"),
                booking.bookingStatus
            ];

            values.forEach(function (value) {

                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });


            // ==================================
            // ACTION BUTTONS
            // ==================================

            const actionCell = document.createElement("td");


            // EDIT BUTTON

            const editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.className = "update-btn";
            editButton.type = "button";

            editButton.addEventListener("click", function () {

                editingBookingId = booking.bookingID;

                // Fill existing booking details in form
                customerNameInput.value = booking.customerName;
                
                // Keep existing hall name available in dropdown
                const hallExists = Array.from(hallNameInput.options)
                    .some(option => option.value === booking.hallName);

                if (!hallExists && booking.hallName) {
                    const option = document.createElement("option");
                    option.value = booking.hallName;
                    option.textContent = booking.hallName;
                    hallNameInput.appendChild(option);
                }

                hallNameInput.value = booking.hallName;

                eventDateInput.value = booking.eventDate;
                document.getElementById("hallCapacity").value =
                    booking.hallCapacity;

                document.getElementById("rentAmount").value =
                    booking.rentAmount;

                document.getElementById("bookingStatus").value =
                    booking.bookingStatus;

                // Switch to edit mode
                submitBtn.style.display = "none";
                updateBtn.style.display = "inline-block";
                cancelEditBtn.style.display = "inline-block";

                message.style.color = "#174d35";
                message.textContent =
                    "Editing Booking ID: " + booking.bookingID;

                // Scroll to booking form
                bookingForm.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            });


            // DELETE BUTTON

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", async function () {

                const confirmDelete = confirm(
                    "Are you sure you want to delete Booking ID " +
                    booking.bookingID + "?"
                );

                if (!confirmDelete) return;

                try {

                    const response = await fetch(
                        "/api/v1/hall-bookings/" + booking.bookingID,
                        {
                            method: "DELETE"
                        }
                    );

                    if (!response.ok) {
                        throw new Error("Unable to delete booking.");
                    }

                    alert("Booking deleted successfully!");

                    await loadBookings();

                } catch (error) {

                    alert("Error: " + error.message);

                }

            });


            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);

            bookingsTableBody.appendChild(row);

        });

    } catch (error) {

        bookingListMessage.textContent = "Error: " + error.message;

    }

}


// ==========================================
// UPDATE EXISTING BOOKING
// ==========================================

updateBtn.addEventListener("click", async function () {

    if (editingBookingId === null) {
        message.style.color = "red";
        message.textContent = "Please select a booking to edit.";
        return;
    }

    const updatedBooking = getBookingData();

    if (!validateBooking(updatedBooking)) {
        return;
    }

    message.style.color = "#174d35";
    message.textContent = "Updating booking...";

    try {

        const response = await fetch(
            "/api/v1/hall-bookings/" + editingBookingId,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedBooking)
            }
        );

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                result.error || result.message || "Unable to update booking."
            );
        }

        message.style.color = "green";
        message.textContent =
            "Booking updated successfully!";

        resetBookingForm();

        await loadBookings();

    } catch (error) {

        message.style.color = "red";
        message.textContent = "Error: " + error.message;

    }

});


// ==========================================
// CANCEL EDIT
// ==========================================

cancelEditBtn.addEventListener("click", function () {

    resetBookingForm();

    message.style.color = "#174d35";
    message.textContent = "Edit cancelled.";

});


// ==========================================
// DISPLAY REPORT RESULTS
// ==========================================

function displayReport(bookings, resultDiv) {

    resultDiv.innerHTML = "";

    if (bookings.length === 0) {
        resultDiv.textContent = "No bookings found for this report.";
        return;
    }

    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    const headers = [
        "Booking ID",
        "Customer Name",
        "Hall Name",
        "Event Date",
        "Capacity",
        "Rent Amount",
        "Status"
    ];

    headers.forEach(function (header) {

        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);

    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    bookings.forEach(function (booking) {

        const row = document.createElement("tr");

        const values = [
            booking.bookingID,
            booking.customerName,
            booking.hallName,
            booking.eventDate,
            booking.hallCapacity,
            "₹" + Number(booking.rentAmount).toLocaleString("en-IN"),
            booking.bookingStatus
        ];

        values.forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        tbody.appendChild(row);

    });

    table.appendChild(tbody);
    resultDiv.appendChild(table);

}


// ==========================================
// DATE RANGE REPORT
// ==========================================

document.getElementById("dateReportBtn")
    .addEventListener("click", async function () {

        const startDate = document.getElementById("startDate").value;
        const endDate = document.getElementById("endDate").value;

        const resultDiv = document.getElementById("dateReportResult");

        if (!startDate || !endDate) {
            resultDiv.textContent = "Please select both dates.";
            return;
        }

        if (startDate > endDate) {
            resultDiv.textContent =
                "Start date cannot be after end date.";
            return;
        }

        try {

            const params = new URLSearchParams({
                start: startDate,
                end: endDate
            });

            const response = await fetch(
                `/api/v1/hall-bookings/reports/dates?${params}`
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Unable to generate date report."
                );
            }

            displayReport(result, resultDiv);

        } catch (error) {

            resultDiv.textContent = "Error: " + error.message;

        }

    });


// ==========================================
// HALL CAPACITY REPORT
// ==========================================

document.getElementById("capacityReportBtn")
    .addEventListener("click", async function () {

        const minCapacity =
            document.getElementById("minCapacity").value;

        const resultDiv =
            document.getElementById("capacityReportResult");

        if (!minCapacity || Number(minCapacity) <= 50) {
            resultDiv.textContent =
                "Please enter a capacity greater than 50.";
            return;
        }

        try {

            const params = new URLSearchParams({
                minCapacity: minCapacity
            });

            const response = await fetch(
                `/api/v1/hall-bookings/reports/capacity?${params}`
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Unable to generate capacity report."
                );
            }

            displayReport(result, resultDiv);

        } catch (error) {

            resultDiv.textContent = "Error: " + error.message;

        }

    });


// ==========================================
// BOOKING STATUS REPORT
// ==========================================

document.getElementById("statusReportBtn")
    .addEventListener("click", async function () {

        const status =
            document.getElementById("reportStatus").value;

        const resultDiv =
            document.getElementById("statusReportResult");

        if (!status) {
            resultDiv.textContent =
                "Please select a booking status.";
            return;
        }

        try {

            const params = new URLSearchParams({
                status: status
            });

            const response = await fetch(
                `/api/v1/hall-bookings/reports/status?${params}`
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Unable to generate status report."
                );
            }

            displayReport(result, resultDiv);

        } catch (error) {

            resultDiv.textContent = "Error: " + error.message;

        }

    });


// ==========================================
// DASHBOARD BUTTON NAVIGATION
// ==========================================

function scrollToSection(section) {

    if (section) {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}

const dashboardButtons = document.querySelectorAll(".card button");

const dashboardActions = [
    {
        label: "New Booking",
        target: document.querySelector(".booking-form-section")
    },
    {
        label: "View Bookings",
        target: document.querySelector(".booking-list-section")
    },
    {
        label: "View Reports",
        target: document.querySelector(".reports-section")
    }
];

dashboardActions.forEach(function (action, index) {

    const button = dashboardButtons[index];

    if (button) {

        button.type = "button";

        button.addEventListener("click", function () {
            scrollToSection(action.target);
        });

    }

});


// ==========================================
// LOAD BOOKINGS WHEN PAGE OPENS
// ==========================================

loadBookings();
