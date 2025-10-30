"use client";

import { useTransition } from "react";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";
import deleteRoom from "@/app/actions/deleteRoom";
import { useRouter } from "next/navigation";

const DeleteRoomButton = ({ roomId }) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (confirmed) {
      startTransition(async () => {
        try {
          const response = await deleteRoom(roomId);

          if (response?.success) {
            toast.success("Room deleted successfully!");
            router.refresh(); // ✅ Immediately re-fetches My Rooms page
          } else {
            toast.error(response?.error || "Failed to delete room");
          }
        } catch (error) {
          console.error("Failed to delete room", error);
          toast.error("Failed to delete room");
        }
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="bg-red-500 text-white px-4 py-2 rounded mb-2 sm:mb-0 w-full sm:w-auto text-center hover:bg-red-700"
    >
      {isPending ? (
        <span>Deleting...</span>
      ) : (
        <>
          <FaTrash className="inline mr-1" /> Delete
        </>
      )}
    </button>
  );
};

export default DeleteRoomButton;
