import Heading from "@/components/Heading";
import MyRoomCard from "@/components/MyRoomCard";
import getMyRooms from "@/app/actions/getMyRooms";

const MyRoomsPage = async () => {
  const rooms = await getMyRooms();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page Heading */}
      <Heading title="My Rooms" />

      {/* Room Listings or Empty Message */}
      {rooms.length > 0 ? (
        <div className="mt-6 space-y-4">
          {rooms.map((room) => (
            <MyRoomCard key={room.$id} room={room} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600 mt-6">You have no room listings</p>
      )}
    </div>
  );
};

export default MyRoomsPage;
