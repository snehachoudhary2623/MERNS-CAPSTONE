// Basic room and booking data for the project.
const rooms = [
  { id: 101, type: "Single Room", price: 1500, status: "Available" },
  { id: 102, type: "Double Room", price: 2500, status: "Available" },
  { id: 103, type: "Deluxe Room", price: 3500, status: "Available" },
  { id: 104, type: "Single Room", price: 1500, status: "Available" },
  { id: 105, type: "Double Room", price: 2500, status: "Available" },
  { id: 106, type: "Deluxe Room", price: 3500, status: "Available" }
];

// Keep bookings in the browser so they remain after refreshing.
let bookings = JSON.parse(localStorage.getItem("hotelBookings")) || [];

document.getElementById("todayDate").textContent =
  new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function saveBookings() {
  localStorage.setItem("hotelBookings", JSON.stringify(bookings));
}

function getRoomStatus(roomId) {
  return bookings.some(booking => booking.roomId === Number(roomId)) ? "Booked" : "Available";
}

function updateRoomOptions() {
  const roomSelect = document.getElementById("bookingRoom");
  roomSelect.innerHTML = '<option value="">Choose a room</option>';

  rooms.forEach(room => {
    if (getRoomStatus(room.id) === "Available") {
      const option = document.createElement("option");
      option.value = room.id;
      option.textContent = `${room.id} - ${room.type} (₹${room.price}/night)`;
      roomSelect.appendChild(option);
    }
  });
}

function updateDashboard() {
  document.getElementById("totalRooms").textContent = rooms.length;
  document.getElementById("availableRooms").textContent =
    rooms.filter(room => getRoomStatus(room.id) === "Available").length;
  document.getElementById("totalBookings").textContent = bookings.length;
}

function showBookings() {
  const list = document.getElementById("bookingList");
  const emptyMessage = document.getElementById("emptyMessage");
  list.innerHTML = "";

  emptyMessage.style.display = bookings.length === 0 ? "block" : "none";

  bookings.forEach(booking => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${booking.name}</td>
      <td>${booking.phone}</td>
      <td>${booking.roomId}</td>
      <td>${booking.checkIn}</td>
      <td>${booking.checkOut}</td>
      <td><button class="delete-btn" onclick="deleteBooking(${booking.id})">Cancel</button></td>
    `;
    list.appendChild(row);
  });
}

function refreshPageData() {
  updateRoomOptions();
  updateDashboard();
  showBookings();
  if (window.renderRooms) window.renderRooms();
}

function deleteBooking(id) {
  bookings = bookings.filter(booking => booking.id !== id);
  saveBookings();
  refreshPageData();
}

document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const phone = document.getElementById("guestPhone").value.trim();
  const roomId = Number(document.getElementById("bookingRoom").value);
  const checkIn = document.getElementById("checkIn").value;
  const checkOut = document.getElementById("checkOut").value;
  const message = document.getElementById("formMessage");

  if (!roomId) {
    message.textContent = "Please select an available room.";
    return;
  }
  if (checkOut <= checkIn) {
    message.textContent = "Check-out date must be after check-in date.";
    return;
  }

  bookings.push({
    id: Date.now(),
    name: name,
    phone: phone,
    roomId: roomId,
    checkIn: checkIn,
    checkOut: checkOut
  });

  saveBookings();
  this.reset();
  message.textContent = "Booking added successfully!";
  refreshPageData();
});

document.getElementById("roomFilter").addEventListener("change", function() {
  if (window.renderRooms) window.renderRooms();
});

document.getElementById("clearBookings").addEventListener("click", function() {
  if (confirm("Are you sure you want to clear all bookings?")) {
    bookings = [];
    saveBookings();
    refreshPageData();
  }
});

// These functions are used by the small React component.
window.hotelRooms = rooms;
window.getHotelRoomStatus = getRoomStatus;
window.renderHotelRoomFilter = () => document.getElementById("roomFilter").value;

refreshPageData();
