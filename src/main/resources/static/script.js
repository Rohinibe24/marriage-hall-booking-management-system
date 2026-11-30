
const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");
const eventDateInput = document.getElementById("eventDate");

const bookingsTableBody = document.getElementById("bookingsTableBody");
const bookingListMessage = document.getElementById("bookingListMessage");


// SET MINIMUM EVENT DATE TO TOMORROW

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

const year = tomorrow.getFullYear();
const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
const day = String(tomorrow.getDate()).padStart(2, "0");

eventDateInput.min = `${year}-${month}-${day}`;


// CREATE NEW BOOKING

bookingForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const bookingData = {
        customerName: document.getElementById("customerName").value.trim(),
        hallName: document.getElementById("hallName").value.trim(),
        eventDate: eventDateInput.value,
        hallCapacity: Number(document.getElementById("hallCapacity").value),
        rentAmount: Number(document.getElementById("rentAmount").value),
        bookingStatus: document.getElementById("bookingStatus").value
    };

    message.style.color = "#174d35";
    message.textContent = "Saving booking...";

    try {

        const response = await fetch("/api/v1/hall-bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || result.message || "Unable to create booking.");
        }

        message.style.color = "green";
        message.textContent =
            "Booking created successfully! Booking ID: " + result.bookingID;

        bookingForm.reset();
        loadBookings();

    } catch (error) {

        message.style.color = "red";
        message.textContent = "Error: " + error.message;

    }

});


// DISPLAY ALL BOOKINGS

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

        bookings.forEach(function(booking) {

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

            values.forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });


            // ACTION BUTTONS

            const actionCell = document.createElement("td");


            // UPDATE BUTTON

            const updateButton = document.createElement("button");
            updateButton.textContent = "Update";
            updateButton.className = "update-btn";

            updateButton.addEventListener("click", async function() {

                const customerName = prompt("Enter Customer Name:", booking.customerName);
                if (customerName === null) return;

                const hallName = prompt("Enter Hall Name:", booking.hallName);
                if (hallName === null) return;

                const eventDate = prompt("Enter Event Date (YYYY-MM-DD):", booking.eventDate);
                if (eventDate === null) return;

                const hallCapacity = prompt("Enter Hall Capacity:", booking.hallCapacity);
                if (hallCapacity === null) return;

                const rentAmount = prompt("Enter Rent Amount:", booking.rentAmount);
                if (rentAmount === null) return;

                const bookingStatus = prompt(
                    "Enter Booking Status (CONFIRMED, PENDING, CANCELLED):",
                    booking.bookingStatus
                );

                if (bookingStatus === null) return;

                const updatedBooking = {
                    customerName: customerName.trim(),
                    hallName: hallName.trim(),
                    eventDate: eventDate.trim(),
                    hallCapacity: Number(hallCapacity),
                    rentAmount: Number(rentAmount),
                    bookingStatus: bookingStatus.trim().toUpperCase()
                };

                if (
                    !updatedBooking.customerName ||
                    !updatedBooking.hallName ||
                    !updatedBooking.eventDate ||
                    !updatedBooking.bookingStatus ||
                    updatedBooking.hallCapacity <= 50 ||
                    updatedBooking.rentAmount <= 0
                ) {
                    alert("Please enter valid booking details.");
                    return;
                }

                try {

                    const response = await fetch(
                        "/api/v1/hall-bookings/" + booking.bookingID,
                        {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(updatedBooking)
                        }
                    );

                    const result = await response.json();

                    if (!response.ok) {
                        throw new Error(result.error || result.message || "Unable to update booking.");
                    }

                    alert("Booking updated successfully!");
                    loadBookings();

                } catch (error) {

                    alert("Error: " + error.message);

                }

            });


            // DELETE BUTTON

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", async function() {

                const confirmDelete = confirm(
                    "Are you sure you want to delete Booking ID " + booking.bookingID + "?"
                );

                if (!confirmDelete) return;

                try {

                    const response = await fetch(
                        "/api/v1/hall-bookings/" + booking.bookingID,
                        { method: "DELETE" }
                    );

                    if (!response.ok) {
                        throw new Error("Unable to delete booking.");
                    }

                    alert("Booking deleted successfully!");
                    loadBookings();

                } catch (error) {

                    alert("Error: " + error.message);

                }

            });


            actionCell.appendChild(updateButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);
            bookingsTableBody.appendChild(row);

        });

    } catch (error) {

        bookingListMessage.textContent = "Error: " + error.message;

    }

}


// DISPLAY REPORT RESULTS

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

    headers.forEach(function(header) {
        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    bookings.forEach(function(booking) {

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

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tbody.appendChild(row);

    });

    table.appendChild(tbody);
    resultDiv.appendChild(table);

}


// DATE RANGE REPORT

document.getElementById("dateReportBtn").addEventListener("click", async function() {

    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const resultDiv = document.getElementById("dateReportResult");

    if (!startDate || !endDate) {
        resultDiv.textContent = "Please select both dates.";
        return;
    }

    if (startDate > endDate) {
        resultDiv.textContent = "Start date cannot be after end date.";
        return;
    }

    try {

        const response = await fetch(
            `/api/v1/hall-bookings/reports/dates?start=${startDate}&end=${endDate}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to generate date report.");
        }

        displayReport(result, resultDiv);

    } catch (error) {

        resultDiv.textContent = "Error: " + error.message;

    }

});


// HALL CAPACITY REPORT

document.getElementById("capacityReportBtn").addEventListener("click", async function() {

    const minCapacity = document.getElementById("minCapacity").value;
    const resultDiv = document.getElementById("capacityReportResult");

    if (!minCapacity || Number(minCapacity) <= 50) {
        resultDiv.textContent = "Please enter a capacity greater than 50.";
        return;
    }

    try {

        const response = await fetch(
            `/api/v1/hall-bookings/reports/capacity?minCapacity=${minCapacity}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to generate capacity report.");
        }

        displayReport(result, resultDiv);

    } catch (error) {

        resultDiv.textContent = "Error: " + error.message;

    }

});


// BOOKING STATUS REPORT

document.getElementById("statusReportBtn").addEventListener("click", async function() {

    const status = document.getElementById("reportStatus").value;
    const resultDiv = document.getElementById("statusReportResult");

    if (!status) {
        resultDiv.textContent = "Please select a booking status.";
        return;
    }

    try {

        const response = await fetch(
            `/api/v1/hall-bookings/reports/status?status=${status}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to generate status report.");
        }

        displayReport(result, resultDiv);

    } catch (error) {

        resultDiv.textContent = "Error: " + error.message;

    }

});


// LOAD BOOKINGS WHEN PAGE OPENS

loadBookings();

// DASHBOARD BUTTON NAVIGATION

function scrollToSection(section) {
    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

const dashboardButtons = Array.from(
    document.querySelectorAll("button")
);

const dashboardActions = [
    {
        label: "New Booking",
        target: document.getElementById("bookingForm")
    },
    {
        label: "View Bookings",
        target: document.querySelector(".booking-list-section")
            || document.getElementById("bookingsTable")
    },
    {
        label: "View Reports",
        target: document.querySelector(".booking-reports-section")
            || document.getElementById("dateReportBtn")
    }
];

dashboardActions.forEach(function(action) {

    const button = dashboardButtons.find(function(btn) {
        return btn.textContent.trim() === action.label;
    });

    if (button) {
        button.type = "button";

        button.addEventListener("click", function() {
            scrollToSection(action.target);
        });
    }

});
