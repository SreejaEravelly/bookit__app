import Image from "next/image";
import Link from "next/link";

const RoomCard = ({ room }) => {
  const bucketId = process.env.NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ROOMS;
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT;

  // ✅ Fallback image
  const imageUrl = room?.image
    ? `https://cloud.appwrite.io/v1/storage/buckets/${bucketId}/files/${room.image}/view?project=${projectId}`
    : "/images/no-image.jpg";

  // ✅ Make sure we have a valid ID
  const roomId = room?.$id || room?.id;

  return (
    <div className="bg-white shadow rounded-lg p-4 mt-4 flex flex-col sm:flex-row justify-between items-center min-h-[180px]">
      {/* Left section */}
      <div className="flex flex-col sm:flex-row sm:space-x-4 items-center sm:items-start w-full sm:w-auto">
        {/* Image */}
        <div className="w-[160px] h-[120px] flex justify-center items-center bg-gray-100 rounded-md overflow-hidden">
          <Image
            src={imageUrl}
            width={160}
            height={120}
            alt={room?.name || "Room image"}
            className="object-cover w-full h-full rounded-md"
          />
        </div>

        {/* Room Details */}
        <div className="mt-3 sm:mt-0 space-y-2">
          <h4 className="text-lg font-semibold text-gray-900">
            {room?.name || "Unnamed Room"}
          </h4>

          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Address: </span>
            {room?.address || "Not provided"}
          </p>

          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Availability: </span>
            {room?.availability || "N/A"}
          </p>

          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Price: </span>
            {room?.price_per_hour ? `$${room.price_per_hour}/hr` : "-"}
          </p>
        </div>
      </div>

      {/* Right section - View Room button */}
      <div className="flex justify-center sm:justify-end w-full sm:w-auto mt-4 sm:mt-0">
        {roomId ? (
          <Link
            href={`/rooms/${roomId}`}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-600 transition w-full sm:w-auto text-center"
          >
            View Room
          </Link>
        ) : (
          <span className="text-gray-400 text-sm">Room ID missing</span>
        )}
      </div>
    </div>
  );
};

export default RoomCard;
