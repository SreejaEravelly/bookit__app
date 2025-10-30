import Link from "next/link";
import CancelBookingButton from "./CancelBookingButton";

const BookedRoomCard = ({ booking }) => {
  const room = booking?.room || {}; // ✅ Always safe
  const roomId = room?.$id || room?.id;

  return (
    <div className="bg-white shadow rounded-lg p-4 mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
      {/* Left side: room + booking info */}
      <div>
        <h4 className="text-lg font-semibold">{room?.name || "Room Name Not Found"}</h4>

        <p className="text-sm text-gray-600">
          <strong>Check In:</strong>{" "}
          {booking?.check_in
            ? new Date(booking.check_in).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })
            : "N/A"}
        </p>

        <p className="text-sm text-gray-600">
          <strong>Check Out:</strong>{" "}
          {booking?.check_out
            ? new Date(booking.check_out).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })
            : "N/A"}
        </p>
      </div>

      {/* Right side: buttons */}
      <div className="flex flex-col sm:flex-row w-full sm:w-auto sm:space-x-2 mt-2 sm:mt-0">
        {roomId ? (
          <Link
            href={`/rooms/${roomId}`}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-2 sm:mb-0 w-full sm:w-auto text-center hover:bg-blue-700 transition"
          >
            View Room
          </Link>
        ) : (
          <span className="text-gray-400 text-sm mb-2 sm:mb-0">
            Room not available
          </span>
        )}

        <CancelBookingButton bookingId={booking.$id} />
      </div>
    </div>
  );
};

export default BookedRoomCard;
