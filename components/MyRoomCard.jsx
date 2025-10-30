import Link from "next/link";
import { FaEye } from "react-icons/fa";
import DeleteRoomButton from "./DeleteRoomButton";

const MyRoomCard = ({ room }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 mt-4 flex justify-between items-center w-full">
      {/* Left: Room Name */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          {room.name || "Untitled Room"}
        </h2>
      </div>

      {/* Right: Buttons pushed to extreme right */}
      <div className="flex items-center space-x-3 ml-auto">
        <Link
          href={`/rooms/${room.$id}`}
          className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
        >
          <FaEye className="mr-2" /> View
        </Link>

        <DeleteRoomButton roomId={room.$id} />
      </div>
    </div>
  );
};

export default MyRoomCard;
