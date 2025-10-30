'use client';

import { toast } from 'react-toastify';
import cancelBooking from '@/app/actions/cancelBooking';

const CancelBookingButton = ({ bookingId }) => {
  const handleCancelClick = async () => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    try {
      const result = await cancelBooking(bookingId);

      if (result?.success) {
        toast.success('Booking cancelled successfully!');
        // 🔄 Reload the page to refresh bookings after cancel
        window.location.reload();
      } else {
        toast.error(result?.error || 'Failed to cancel booking.');
      }
    } catch (error) {
      console.error('❌ Failed to cancel booking:', error);
      toast.error('Something went wrong while cancelling booking.');
    }
  };

  return (
    <button
      onClick={handleCancelClick}
      className="bg-red-500 text-white px-4 py-2 rounded w-full sm:w-auto text-center hover:bg-red-700 transition"
    >
      Cancel Booking
    </button>
  );
};

export default CancelBookingButton;
