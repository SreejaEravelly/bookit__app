"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify"; // ✅ npm install react-hot-toast
import bookRoom from "@/app/actions/bookRoom"; // ✅ make sure this path is correct

export default function BookingForm({ roomId }) {
  const router = useRouter();

  const [checkInDate, setCheckInDate] = useState("");
  const [checkInTime, setCheckInTime] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [checkOutTime, setCheckOutTime] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("room_id", roomId);
    formData.append("check_in_date", checkInDate);
    formData.append("check_in_time", checkInTime);
    formData.append("check_out_date", checkOutDate);
    formData.append("check_out_time", checkOutTime);

    const result = await bookRoom(null, formData);
    setIsLoading(false);

    if (result?.error) {
      toast.error(result.error);
      return;
    }

    if (result?.success) {
      toast.success("🎉 Room booked successfully!");
      setTimeout(() => {
        router.push("/bookings");
      }, 1500);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <div>
        <label className="block text-sm font-medium mb-1">Check-In Date</label>
        <input
          type="date"
          value={checkInDate}
          onChange={(e) => setCheckInDate(e.target.value)}
          className="w-full border rounded-md p-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Check-In Time</label>
        <input
          type="time"
          value={checkInTime}
          onChange={(e) => setCheckInTime(e.target.value)}
          className="w-full border rounded-md p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Check-Out Date</label>
        <input
          type="date"
          value={checkOutDate}
          onChange={(e) => setCheckOutDate(e.target.value)}
          className="w-full border rounded-md p-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Check-Out Time</label>
        <input
          type="time"
          value={checkOutTime}
          onChange={(e) => setCheckOutTime(e.target.value)}
          className="w-full border rounded-md p-2"
        />
      </div>

      <div className="sm:col-span-2 mt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 disabled:opacity-50"
        >
          {isLoading ? "Booking..." : "Book Room"}
        </button>
      </div>
    </form>
  );
}
