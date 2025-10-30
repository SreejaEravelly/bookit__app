"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Heading from "@/components/Heading";
import BookedRoomCard from "@/components/BookedRoomCard";

export default function BookingsClient({ bookings }) {
  const [showMessage, setShowMessage] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("success")) {
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 3000);
    }
  }, [searchParams]);

  return (
    <div className="max-w-5xl mx-auto mt-8 text-left px-4 relative">
      {showMessage && (
        <div className="fixed top-6 right-6 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-opacity">
          ✅ Room booked successfully!
        </div>
      )}

      <Heading title="My Bookings" />

      {(!bookings || bookings.length === 0) ? (
        <p className="text-gray-600 text-sm">You have no bookings</p>
      ) : (
        bookings.map((booking) => (
          <BookedRoomCard key={booking.$id} booking={booking} />
        ))
      )}
    </div>
  );
}
