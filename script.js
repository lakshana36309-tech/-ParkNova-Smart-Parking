
// =====================================
// PARKNOVA - SMART PARKING SYSTEM
// =====================================

// SAMPLE PARKING DATA

const parkingLocations = [
    {
        name: "City Central Parking",
        area: "Downtown",
        available: 248,
        occupied: 152,
        price: 30,
        ev: true
    },
    {
        name: "Metro Smart Parking",
        area: "Metro Station",
        available: 85,
        occupied: 115,
        price: 25,
        ev: false
    },
    {
        name: "Tech Park Parking",
        area: "IT Park",
        available: 120,
        occupied: 80,
        price: 40,
        ev: true
    }
];

// =====================================
// PARKING SEARCH
// =====================================

const searchForm = document.getElementById("parkingSearchForm");
const locationSearch = document.getElementById("locationSearch");
const parkingResults = document.getElementById("parkingResults");
const searchMessage = document.getElementById("searchMessage");

function displayParkingLocations(locations) {

    parkingResults.innerHTML = "";

    if (locations.length === 0) {
        searchMessage.textContent =
            "No parking locations found. Try another location.";
        return;
    }

    searchMessage.textContent =
        locations.length + " parking location(s) found.";

    locations.forEach(location => {

        const card = document.createElement("div");
        card.className = "parking-result-card";

        card.innerHTML = `
            <h3>${location.name}</h3>
            <p>⌖ ${location.area}</p>

            <p>Available spaces:
                <strong>${location.available}</strong>
            </p>

            <p>Occupied spaces:
                <strong>${location.occupied}</strong>
            </p>

            <p>Parking fee: ₹${location.price}/hour</p>

            <p>${location.ev
                ? "⚡ EV charging available"
                : "Regular parking only"}</p>

            <button type="button" class="result-details-button">
                View Details →
            </button>
        `;

        const detailsButton =
            card.querySelector(".result-details-button");

        detailsButton.addEventListener("click", () => {

            searchMessage.textContent =
                location.name + ": " +
                location.available +
                " sample spaces available. Fee: ₹" +
                location.price + " per hour.";

        });

        parkingResults.appendChild(card);
    });
}

if (searchForm) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const searchValue =
            locationSearch.value.trim().toLowerCase();

        if (searchValue === "") {
            searchMessage.textContent =
                "Please enter a parking location.";

            parkingResults.innerHTML = "";
            return;
        }

        const filteredLocations = parkingLocations.filter(location => {

            return (
                location.name.toLowerCase().includes(searchValue) ||
                location.area.toLowerCase().includes(searchValue)
            );

        });

        displayParkingLocations(filteredLocations);

        // Record the search in the dashboard
        if (filteredLocations.length > 0 &&
            typeof recordRecentSearch === "function") {

            recordRecentSearch(filteredLocations[0].name);
        }

    });
}

// =====================================
// HERO PARKING STATUS
// =====================================

const statusButton = document.getElementById("statusButton");
const statusMessage = document.getElementById("statusMessage");

if (statusButton) {

    statusButton.addEventListener("click", function() {

        const location = parkingLocations[0];

        statusMessage.textContent =
            "City Central: " +
            location.available +
            " available and " +
            location.occupied +
            " occupied spaces (sample data).";

    });
}

// =====================================
// UPDATE HERO PARKING PROGRESS
// =====================================

const availableCount =
    document.getElementById("availableCount");

const availableLabel =
    document.getElementById("availableLabel");

const occupiedLabel =
    document.getElementById("occupiedLabel");

const progressFill =
    document.getElementById("progressFill");

if (
    availableCount &&
    availableLabel &&
    occupiedLabel &&
    progressFill
) {

    const centralParking = parkingLocations[0];

    const totalSpaces =
        centralParking.available + centralParking.occupied;

    const availablePercentage =
        (centralParking.available / totalSpaces) * 100;

    availableCount.textContent = centralParking.available;
    availableLabel.textContent = "Available Spaces";
    occupiedLabel.textContent =
        centralParking.occupied + " Occupied";

    progressFill.style.width =
        availablePercentage + "%";
}

// =====================================
// FEATURE INFORMATION
// =====================================

const featureButtons =
    document.querySelectorAll(".feature-button");

const featureDetails =
    document.getElementById("featureDetails");

const featureTitle =
    document.getElementById("featureTitle");

const featureDescription =
    document.getElementById("featureDescription");

const closeFeature =
    document.getElementById("closeFeature");

const featureInformation = {

    availability: {
        title: "Live Parking Availability",
        description:
            "Check sample available and occupied parking spaces " +
            "at different parking locations. This prototype uses " +
            "demonstration data rather than real parking sensors."
    },

    location: {
        title: "Smart Location Discovery",
        description:
            "Explore parking areas such as Downtown, Metro Station " +
            "and IT Park. Search for a convenient location using " +
            "the parking search feature."
    },

    ev: {
        title: "Electric Vehicle Friendly",
        description:
            "Find sample parking locations that offer EV charging " +
            "facilities. This prototype uses demonstration data."
    }
};

featureButtons.forEach(button => {

    button.addEventListener("click", function() {

        const feature = button.dataset.feature;
        const information = featureInformation[feature];

        if (!information || !featureDetails) return;

        featureTitle.textContent = information.title;
        featureDescription.textContent = information.description;

        featureDetails.hidden = false;

        featureDetails.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });
});

if (closeFeature) {

    closeFeature.addEventListener("click", function() {
        featureDetails.hidden = true;
    });

}

// =====================================
// NAVIGATION
// =====================================

const menuToggle =
    document.getElementById("menuToggle");

const navigation =
    document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function() {
        navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {
            navigation.classList.remove("active");
        });

    });
}

// =====================================
// DASHBOARD STATISTICS
// =====================================

const dashboardCards =
    document.querySelectorAll(".dashboard-card h3");

if (dashboardCards.length >= 4) {

    const totalAvailable =
        parkingLocations.reduce(
            (sum, location) => sum + location.available, 0
        );

    const totalOccupied =
        parkingLocations.reduce(
            (sum, location) => sum + location.occupied, 0
        );

    const totalSpaces = totalAvailable + totalOccupied;
    const evSpaces = 36;

    dashboardCards[0].textContent = totalSpaces;
    dashboardCards[1].textContent = totalAvailable;
    dashboardCards[2].textContent = totalOccupied;
    dashboardCards[3].textContent = evSpaces;

    const availableBar =
        document.querySelector(".chart-available");

    const occupiedBar =
        document.querySelector(".chart-occupied");

    const availablePercentage =
        (totalAvailable / totalSpaces) * 100;

    const occupiedPercentage =
        (totalOccupied / totalSpaces) * 100;

    if (availableBar && occupiedBar) {

        availableBar.style.width =
            availablePercentage + "%";

        occupiedBar.style.width =
            occupiedPercentage + "%";
    }

    const legend = document.querySelector(".chart-legend");

    if (legend) {

        legend.innerHTML = `
            <span>
                <i class="legend-dot available-dot"></i>
                Available — ${availablePercentage.toFixed(1)}%
            </span>

            <span>
                <i class="legend-dot occupied-dot"></i>
                Occupied — ${occupiedPercentage.toFixed(1)}%
            </span>
        `;
    }
}

console.log("ParkNova Smart Parking System loaded successfully!");

// =====================================
// FEATURE 1 - INTERACTIVE PARKING MAP
// =====================================

const parkingGrid = document.getElementById("parkingGrid");
const mapLocation = document.getElementById("mapLocation");
const slotDetails = document.getElementById("slotDetails");

if (parkingGrid && mapLocation && slotDetails) {

    const parkingLayouts = {

        central: {
            name: "City Central Parking",
            slots: [
                "available", "occupied", "available", "ev",
                "reserved", "available", "occupied", "available",
                "occupied", "available", "available", "ev",
                "available", "reserved", "occupied", "available",
                "available", "occupied", "available", "available",
                "ev", "available", "reserved", "occupied",
                "available", "available", "occupied", "available",
                "occupied", "available", "ev", "available"
            ]
        },

        metro: {
            name: "Metro Smart Parking",
            slots: [
                "occupied", "available", "reserved", "available",
                "available", "occupied", "available", "ev",
                "available", "occupied", "available", "reserved",
                "occupied", "available", "ev", "available",
                "available", "reserved", "occupied", "available",
                "ev", "available", "occupied", "available",
                "available", "occupied", "available", "reserved",
                "occupied", "available", "available", "ev"
            ]
        },

        tech: {
            name: "Tech Park Parking",
            slots: [
                "available", "available", "occupied", "ev",
                "reserved", "occupied", "available", "available",
                "occupied", "available", "ev", "available",
                "available", "occupied", "available", "reserved",
                "ev", "available", "occupied", "available",
                "available", "reserved", "available", "occupied",
                "occupied", "available", "available", "ev",
                "available", "occupied", "reserved", "available"
            ]
        }
    };

    function renderParkingMap() {

        const locationKey = mapLocation.value;
        const layout = parkingLayouts[locationKey];

        parkingGrid.innerHTML = "";

        layout.slots.forEach((status, index) => {

            const slot = document.createElement("button");

            slot.className = `parking-slot ${status}`;

            slot.textContent =
                `P${String(index + 1).padStart(2, "0")}`;

            slot.type = "button";

            slot.setAttribute(
                "aria-label",
                `Parking slot ${index + 1}, ${status}`
            );

            if (status === "available" || status === "ev") {

                slot.addEventListener("click", () => {

                    document.querySelectorAll(".parking-slot")
                        .forEach(item =>
                            item.classList.remove("selected")
                        );

                    slot.classList.add("selected");

                    const slotType = status === "ev"
                        ? "EV Charging Space"
                        : "Standard Parking Space";

                    slotDetails.innerHTML = `
                        <span>SELECTED PARKING SPACE</span>

                        <h3>${slot.textContent}</h3>

                        <p>
                            <strong>Location:</strong>
                            ${layout.name}
                        </p>

                        <p>
                            <strong>Status:</strong>
                            ${status === "ev"
                                ? "EV Charging Available"
                                : "Available"}
                        </p>

                        <p>
                            <strong>Type:</strong>
                            ${slotType}
                        </p>

                        <p>
                            This is a sample parking slot in the
                            ParkNova prototype.
                        </p>

                        <button
                            type="button"
                            id="bookThisSlot"
                            class="book-slot-btn">
                            Book This Slot →
                        </button>
                    `;

                    const bookButton =
                        document.getElementById("bookThisSlot");

                    bookButton.addEventListener("click", () => {
                        openBookingForm(layout, slot);
                    });

                });
            }

            parkingGrid.appendChild(slot);
        });

        slotDetails.innerHTML = `
            <span>PARKING LOCATION SELECTED</span>

            <h3>${layout.name}</h3>

            <p>
                Select a green or blue parking slot
                to view its details.
            </p>
        `;

        const bookingPanel =
            document.getElementById("bookingPanel");

        if (bookingPanel) {
            bookingPanel.hidden = true;
        }
    }

    mapLocation.addEventListener("change", renderParkingMap);

    renderParkingMap();
}

// =====================================
// FEATURE 2 - SMART PARKING BOOKING
// =====================================

const bookingPanel = document.getElementById("bookingPanel");
const bookingForm = document.getElementById("bookingForm");

const bookingLocation =
    document.getElementById("bookingLocation");

const bookingSlot =
    document.getElementById("bookingSlot");

const bookingDate =
    document.getElementById("bookingDate");

const arrivalTime =
    document.getElementById("arrivalTime");

const departureTime =
    document.getElementById("departureTime");

const estimatedFee =
    document.getElementById("estimatedFee");

const bookingMessage =
    document.getElementById("bookingMessage");

// OPEN BOOKING FORM

function openBookingForm(layout, slot) {

    if (!bookingPanel) return;

    const selectedLocation = parkingLocations.find(
        location => location.name === layout.name
    );

    const rate = selectedLocation
        ? selectedLocation.price
        : 30;

    bookingPanel.dataset.location = layout.name;
    bookingPanel.dataset.slot = slot.textContent;
    bookingPanel.dataset.rate = rate;

    bookingLocation.textContent = layout.name;
    bookingSlot.textContent = slot.textContent;

    const today = new Date();

    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    bookingDate.min = localToday;
    bookingDate.value = localToday;

    arrivalTime.value = "10:00";
    departureTime.value = "12:00";

    bookingMessage.textContent = "";

    bookingPanel.hidden = false;

    calculateBookingFee();

    bookingPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// CALCULATE PARKING FEE

function calculateBookingFee() {

    if (
        !bookingPanel ||
        !arrivalTime ||
        !departureTime ||
        !estimatedFee
    ) return;

    const arrival = arrivalTime.value;
    const departure = departureTime.value;

    if (!arrival || !departure || departure <= arrival) {
        estimatedFee.textContent = "Invalid time";
        return;
    }

    const [arrivalHour, arrivalMinute] =
        arrival.split(":").map(Number);

    const [departureHour, departureMinute] =
        departure.split(":").map(Number);

    const arrivalMinutes =
        arrivalHour * 60 + arrivalMinute;

    const departureMinutes =
        departureHour * 60 + departureMinute;

    const duration =
        (departureMinutes - arrivalMinutes) / 60;

    const rate =
        Number(bookingPanel.dataset.rate || 30);

    const fee =
        Math.ceil(duration) * rate;

    estimatedFee.textContent = "₹" + fee;
}

// UPDATE FEE WHEN TIME CHANGES

if (arrivalTime && departureTime) {

    arrivalTime.addEventListener(
        "change",
        calculateBookingFee
    );

    departureTime.addEventListener(
        "change",
        calculateBookingFee
    );
}

// =====================================
// FEATURE 3 - PARKING COST CALCULATOR
// =====================================

const calculatorLocation =
    document.getElementById("calculatorLocation");

const parkingHours =
    document.getElementById("parkingHours");

const calculateCostBtn =
    document.getElementById("calculateCostBtn");

const calculatedCost =
    document.getElementById("calculatedCost");

const hourlyRate =
    document.getElementById("hourlyRate");

const durationDisplay =
    document.getElementById("durationDisplay");

const locationDisplay =
    document.getElementById("locationDisplay");

function calculateParkingCost() {

    if (
        !calculatorLocation ||
        !parkingHours ||
        !calculatedCost
    ) return;

    const selectedLocation = parkingLocations.find(location => {

        if (calculatorLocation.value === "central") {
            return location.name === "City Central Parking";
        }

        if (calculatorLocation.value === "metro") {
            return location.name === "Metro Smart Parking";
        }

        return location.name === "Tech Park Parking";
    });

    const hours = Number(parkingHours.value);

    if (
        !selectedLocation ||
        !Number.isInteger(hours) ||
        hours < 1 ||
        hours > 24
    ) {

        calculatedCost.textContent = "Invalid";
        durationDisplay.textContent = "Enter 1–24 hours";
        return;
    }

    const rate = selectedLocation.price;
    const total = rate * hours;

    calculatedCost.textContent = `₹${total}`;
    hourlyRate.textContent = `₹${rate}`;

    durationDisplay.textContent =
        `${hours} ${hours === 1 ? "Hour" : "Hours"}`;

    locationDisplay.textContent = selectedLocation.name;
}

if (calculateCostBtn) {
    calculateCostBtn.addEventListener("click", calculateParkingCost);
}

if (calculatorLocation) {
    calculatorLocation.addEventListener("change", calculateParkingCost);
}

// =====================================
// FEATURE 4 - ADVANCED ANALYTICS
// =====================================

// Analytics values and charts are displayed
// using the HTML and CSS sections.

// =====================================
// FEATURE 5 - PARKING COMPARISON
// =====================================

const compareLocation1 =
    document.getElementById("compareLocation1");

const compareLocation2 =
    document.getElementById("compareLocation2");

const compareParkingBtn =
    document.getElementById("compareParkingBtn");

function compareParkingLocations() {

    const locations = {
        central: {
            name: "City Central Parking",
            available: 248,
            total: 400,
            price: 30,
            ev: true
        },

        metro: {
            name: "Metro Smart Parking",
            available: 85,
            total: 200,
            price: 25,
            ev: true
        },

        tech: {
            name: "Tech Park Parking",
            available: 120,
            total: 200,
            price: 40,
            ev: false
        }
    };

    const first = locations[compareLocation1.value];
    const second = locations[compareLocation2.value];

    const winner =
        document.getElementById("comparisonWinner");

    if (compareLocation1.value === compareLocation2.value) {
        winner.textContent =
            "Please select two different parking locations.";
        return;
    }

    function updateCard(location, number) {

        const rate =
            (location.available / location.total) * 100;

        document.getElementById(`compareName${number}`).textContent =
            location.name;

        document.getElementById(`compareAvailable${number}`).textContent =
            location.available;

        document.getElementById(`comparePrice${number}`).textContent =
            `₹${location.price}`;

        document.getElementById(`compareEV${number}`).textContent =
            location.ev ? "Available" : "Not Available";

        document.getElementById(`compareRate${number}`).textContent =
            `${Number(rate.toFixed(1))}%`;
    }

    updateCard(first, 1);
    updateCard(second, 2);

    if (first.available > second.available) {

        winner.textContent =
            `${first.name} has more available spaces ` +
            `(${first.available} vs ${second.available}).`;

    } else if (second.available > first.available) {

        winner.textContent =
            `${second.name} has more available spaces ` +
            `(${second.available} vs ${first.available}).`;

    } else {

        winner.textContent =
            "Both locations have the same number of available spaces.";
    }
}

if (compareParkingBtn) {
    compareParkingBtn.addEventListener(
        "click",
        compareParkingLocations
    );
}

// =====================================
// FEATURE 6 - EV CHARGING FINDER
// =====================================

const evLocationSelect =
    document.getElementById("evLocationSelect");

const evLocations = {

    central: {
        name: "City Central",
        available: true,
        spaces: 20
    },

    metro: {
        name: "Metro Smart",
        available: true,
        spaces: 16
    },

    tech: {
        name: "Tech Park",
        available: false,
        spaces: 0
    }
};

function updateEVCharging() {

    if (!evLocationSelect) return;

    const selected =
        evLocations[evLocationSelect.value];

    document.getElementById("evParkingName").textContent =
        selected.name;

    document.getElementById("evFacilityStatus").textContent =
        selected.available ? "Available" : "Not Available";

    document.getElementById("evSpaceCount").textContent =
        selected.spaces;

    document.getElementById("evMessage").textContent =
        selected.available
            ? `${selected.name} has ${selected.spaces} EV spaces in this sample dataset.`
            : `${selected.name} has no EV charging facility listed in this sample dataset.`;
}

if (evLocationSelect) {

    evLocationSelect.addEventListener(
        "change",
        updateEVCharging
    );

    updateEVCharging();
}

// =====================================
// FEATURE 7 - USER DASHBOARD
// =====================================

// LOAD SAVED DASHBOARD INFORMATION

let favouriteLocations = JSON.parse(
    localStorage.getItem("parkNovaFavourites") || "[]"
);

let recentSearches = JSON.parse(
    localStorage.getItem("parkNovaRecentSearches") || "[]"
);

let bookingHistory = JSON.parse(
    localStorage.getItem("parkNovaBookingHistory") || "[]"
);

// SAVE DASHBOARD INFORMATION

function saveDashboardData() {

    localStorage.setItem(
        "parkNovaFavourites",
        JSON.stringify(favouriteLocations)
    );

    localStorage.setItem(
        "parkNovaRecentSearches",
        JSON.stringify(recentSearches)
    );

    localStorage.setItem(
        "parkNovaBookingHistory",
        JSON.stringify(bookingHistory)
    );
}

// UPDATE DASHBOARD COUNTS

function updateDashboardCounts() {

    document.getElementById("favouriteCount").textContent =
        favouriteLocations.length;

    document.getElementById("recentSearchCount").textContent =
        recentSearches.length;

    document.getElementById("bookingHistoryCount").textContent =
        bookingHistory.length;
}

// DISPLAY FAVOURITES

function displayFavourites() {

    const list =
        document.getElementById("favouriteList");

    list.innerHTML = "";

    if (favouriteLocations.length === 0) {

        list.innerHTML =
            '<p class="empty-activity">No favourite locations added yet.</p>';
    }

    favouriteLocations.forEach((location, index) => {

        const item = document.createElement("div");
        item.className = "activity-item";

        const name = document.createElement("strong");
        name.textContent = "⭐ " + location;

        const removeButton = document.createElement("button");
        removeButton.className = "remove-favourite";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {

            favouriteLocations.splice(index, 1);

            saveDashboardData();
            displayFavourites();
            updateDashboardCounts();

        });

        item.append(name, removeButton);
        list.appendChild(item);
    });

    updateDashboardCounts();
}

// ADD FAVOURITE

const addFavouriteBtn =
    document.getElementById("addFavouriteBtn");

if (addFavouriteBtn) {

    addFavouriteBtn.addEventListener("click", () => {

        const location =
            document.getElementById("favouriteLocation").value;

        if (favouriteLocations.includes(location)) {

            alert("This location is already in your favourites!");
            return;
        }

        favouriteLocations.push(location);

        saveDashboardData();
        displayFavourites();

    });
}

// DISPLAY RECENT SEARCHES

function displayRecentSearches() {

    const list =
        document.getElementById("recentSearchList");

    list.innerHTML = "";

    if (recentSearches.length === 0) {

        list.innerHTML =
            '<p class="empty-activity">No recent searches yet.</p>';
    }

    recentSearches.forEach(location => {

        const item = document.createElement("div");
        item.className = "activity-item";

        const name = document.createElement("strong");
        name.textContent = "🔍 " + location;

        item.appendChild(name);
        list.appendChild(item);

    });

    updateDashboardCounts();
}

// RECORD RECENT SEARCH

function recordRecentSearch(location) {

    if (!location) return;

    recentSearches =
        recentSearches.filter(item => item !== location);

    recentSearches.unshift(location);

    recentSearches = recentSearches.slice(0, 5);

    saveDashboardData();
    displayRecentSearches();
}

// CONNECT LOCATION SELECTORS TO RECENT SEARCHES

const recentSearchSelectors = [
    document.getElementById("mapLocation"),
    document.getElementById("evLocationSelect"),
    document.getElementById("compareLocation1"),
    document.getElementById("compareLocation2")
];

recentSearchSelectors.forEach(selector => {

    if (selector) {

        selector.addEventListener("change", () => {

            recordRecentSearch(
                selector.options[selector.selectedIndex].text
            );

        });
    }
});

// DISPLAY BOOKING HISTORY

function displayBookingHistory() {

    const list =
        document.getElementById("bookingHistoryList");

    list.innerHTML = "";

    if (bookingHistory.length === 0) {

        list.innerHTML =
            '<p class="empty-activity">No bookings recorded yet.</p>';
    }

    bookingHistory.forEach(booking => {

        const item = document.createElement("div");
        item.className = "activity-item";

        const details = document.createElement("div");

        const name = document.createElement("strong");

        name.textContent =
            booking.location + " - " + booking.slot;

        const date = document.createElement("small");

        date.textContent =
            booking.date + " | " + booking.time +
            " | " + booking.fee;

        details.append(name, date);
        item.appendChild(details);

        list.appendChild(item);

    });

    updateDashboardCounts();
}

// =====================================
// SAVE CONFIRMED BOOKINGS TO DASHBOARD
// =====================================

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const today = new Date();

        const localToday = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        if (
            !bookingDate.value ||
            bookingDate.value < localToday
        ) {

            bookingMessage.textContent =
                "Please select today or a future date.";

            return;
        }

        if (
            !arrivalTime.value ||
            !departureTime.value ||
            departureTime.value <= arrivalTime.value
        ) {

            bookingMessage.textContent =
                "Please select a departure time later than your arrival time.";

            return;
        }

        calculateBookingFee();

        if (estimatedFee.textContent === "Invalid time") {
            return;
        }

        const bookingID =
            "PN-" + Date.now().toString().slice(-7);

        const location =
            bookingPanel.dataset.location;

        const slot =
            bookingPanel.dataset.slot;

        const fee =
            estimatedFee.textContent;

        // SAVE CONFIRMED BOOKING

        const newBooking = {

            id: bookingID,
            location: location,
            slot: slot,
            date: bookingDate.value,
            time: arrivalTime.value + " - " + departureTime.value,
            fee: fee

        };

        bookingHistory.push(newBooking);

        saveDashboardData();
        displayBookingHistory();
        updateDashboardCounts();

        // SHOW BOOKING CONFIRMATION

        bookingMessage.innerHTML = `
            <strong>✓ Booking Confirmed!</strong><br>
            Booking ID: ${bookingID}<br>
            Location: ${location}<br>
            Parking Slot: ${slot}<br>
            Date: ${bookingDate.value}<br>
            Arrival: ${arrivalTime.value}<br>
            Departure: ${departureTime.value}<br>
            Estimated Fee: ${fee}<br>
            <small>
                This is a simulated booking confirmation
                for the ParkNova prototype.
            </small>
        `;

        bookingMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });
}

// =====================================
// INITIALIZE USER DASHBOARD
// =====================================

displayFavourites();
displayRecentSearches();
displayBookingHistory();

console.log("ParkNova Smart Parking System initialized successfully!");

// =====================================
// FEATURE 8 - USER LOGIN STATUS
// =====================================

const navLogin = document.getElementById("navLogin");
const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");

// CHECK LOGIN STATUS
function updateLoginStatus() {

    const isLoggedIn =
        sessionStorage.getItem("parkNovaLoggedIn") === "true";

    const userName =
        sessionStorage.getItem("parkNovaUser");

    if (isLoggedIn && userName) {

        if (navLogin) {
            navLogin.style.display = "none";
        }

        if (welcomeUser) {
            welcomeUser.textContent = "Welcome, " + userName;
            welcomeUser.style.display = "inline-block";
        }

        if (logoutBtn) {
            logoutBtn.style.display = "inline-block";
        }

    } else {

        if (navLogin) {
            navLogin.style.display = "inline-block";
        }

        if (welcomeUser) {
            welcomeUser.style.display = "none";
        }

        if (logoutBtn) {
            logoutBtn.style.display = "none";
        }
    }
}

// LOGOUT FUNCTION
if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        sessionStorage.removeItem("parkNovaLoggedIn");
        sessionStorage.removeItem("parkNovaUser");

        alert("You have logged out successfully!");

        window.location.reload();

    });
}

// INITIALIZE LOGIN STATUS
updateLoginStatus();
