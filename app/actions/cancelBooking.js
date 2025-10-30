'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export default async function cancelBooking(bookingId) {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('appwrite-session');

    // 🔒 If user not logged in
    if (!sessionCookie) {
      redirect('/login');
    }

    const { account, databases } = await createSessionClient(sessionCookie.value);
    const user = await account.get();

    // 🧩 Get the booking document
    const booking = await databases.getDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS,
      bookingId
    );

    // 🚫 Make sure the booking belongs to the current user
    if (booking.user_id !== user.$id) {
      return { error: 'You are not authorized to cancel this booking' };
    }

    // 🗑️ Delete booking
    await databases.deleteDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS,
      bookingId
    );

    // ♻️ Refresh the bookings page
    revalidatePath('/bookings');

    return { success: true };
  } catch (error) {
    console.error('❌ Failed to cancel booking:', error);
    return { error: 'Failed to cancel booking' };
  }
}
