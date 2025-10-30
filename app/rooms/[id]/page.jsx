import getSingleRoom from "@/app/actions/getSingleRoom";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/Heading";

const RoomDetailsPage = async (props) => {
  const params = await props.params; // ✅ Await the params first
  const { id } = params;

  console.log("🆔 Room ID received:", id);

  const room = await getSingleRoom(id);

  if (!room) {
    console.error("❌ Room not found for ID:", id);
    return (
      <div className="max-w-4xl mx-auto px-6 py-8 text-center">
        <Heading title="Room Not Found" />
        <p className="text-gray-600 mt-4">
          The room you are looking for does not exist or has been removed.
        </p>
      </div>
    );
  }

  const bucketId = process.env.NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ROOMS;
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT;

  const imageUrl = room.image
    ? `https://cloud.appwrite.io/v1/storage/buckets/${bucketId}/files/${room.image}/view?project=${projectId}`
    : "/images/no-image.jpg";

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <Link href="/rooms" className="text-blue-600 hover:underline">
        ← Back to Rooms
      </Link>

      <h1 className="text-2xl font-semibold mt-4">{room.name}</h1>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        {/* Image */}
        <div className="w-full md:w-1/2">
          <Image
            src={imageUrl}
            alt={room.name}
            width={600}
            height={400}
            className="rounded-lg object-cover w-full h-[300px]"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 space-y-2 text-gray-800">
          <p><strong>Description:</strong> {room.description}</p>
          <p><strong>Size:</strong> {room.sqft} sq ft</p>
          <p><strong>Availability:</strong> {room.availability}</p>
          <p><strong>Price:</strong> ${room.price_per_hour}/hour</p>
          <p><strong>Address:</strong> {room.address}</p>
          <p><strong>Location:</strong> {room.location}</p>
          <p><strong>Capacity:</strong> {room.capacity}</p>
          <p><strong>Amenities:</strong> {room.amenities}</p>
        </div>
      </div>

      {/* Booking Form */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-xl font-semibold mb-4">Book this Room</h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Check-In Date</label>
            <input type="date" className="w-full border rounded-md p-2 mt-1" />
          </div>

          <div>
            <label className="block text-sm font-medium">Check-In Time</label>
            <input type="time" className="w-full border rounded-md p-2 mt-1" />
          </div>

          <div>
            <label className="block text-sm font-medium">Check-Out Date</label>
            <input type="date" className="w-full border rounded-md p-2 mt-1" />
          </div>

          <div>
            <label className="block text-sm font-medium">Check-Out Time</label>
            <input type="time" className="w-full border rounded-md p-2 mt-1" />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-md mt-2 hover:bg-gray-800"
            >
              Book Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoomDetailsPage;
