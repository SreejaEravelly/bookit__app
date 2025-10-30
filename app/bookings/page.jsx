import Heading from "@/components/Heading";
import BookingsClient from "@/components/BookingsClient"; // ✅ import client
import { createSessionClient } from "@/config/appwrite";
import { cookies } from "next/headers";
import getMyBookings from "../actions/getMyBookings";

export default async function BookingsPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("appwrite-session");

  const { databases } = await createSessionClient(sessionCookie?.value);
  const bookings = await getMyBookings();

  const bookingsWithRooms = bookings?.length
    ? await Promise.all(
        bookings.map(async (booking) => {
          try {
            const room = await databases.getDocument(
              process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
              process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS,
              booking.room_id
            );
            return { ...booking, room };
          } catch {
            return booking;
          }
        })
      )
    : [];

  return <BookingsClient bookings={bookingsWithRooms} />;
}
