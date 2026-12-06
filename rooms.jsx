// A small React component is used to display the room cards.
function RoomCard(props) {
  return (
    <div className="room-card">
      <h3>Room {props.room.id}</h3>
      <p>{props.room.type}</p>
      <p>Price: ₹{props.room.price} per night</p>
      <span className={props.status === "Booked" ? "status booked" : "status"}>
        {props.status}
      </span>
    </div>
  );
}

function RoomList() {
  const filter = window.renderHotelRoomFilter();
  const visibleRooms = window.hotelRooms.filter(room => {
    if (filter === "All") return true;
    return window.getHotelRoomStatus(room.id) === filter;
  });

  return (
    <div className="room-grid">
      {visibleRooms.map(room => (
        <RoomCard
          key={room.id}
          room={room}
          status={window.getHotelRoomStatus(room.id)}
        />
      ))}
      {visibleRooms.length === 0 && <p>No rooms found.</p>}
    </div>
  );
}

const roomRoot = ReactDOM.createRoot(document.getElementById("room-root"));

window.renderRooms = function() {
  roomRoot.render(<RoomList />);
};

window.renderRooms();
