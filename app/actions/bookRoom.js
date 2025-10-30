'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { ID } from 'node-appwrite';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import checkAuth from './checkAuth';
import checkRoomAvailability from './checkRoomAvailability';

export default async function bookRoom(previousState, formData) {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('appwrite-session');

    if (!sessionCookie) {
      // 🔒 User not logged in → redirect to login
      redirect('/login');
    }

    const { databases } = await createSessionClient(sessionCookie.value);
    const { user } = await checkAuth();

    if (!user) {
      return { error: 'You must be logged in to book a room.' };
    }

    // 🧩 Extract form fields
    const checkInDate = formData.get('check_in_date');
    const checkInTime = formData.get('check_in_time');
    const checkOutDate = formData.get('check_out_date');
    const checkOutTime = formData.get('check_out_time');
    const roomId = formData.get('room_id');

    if (!checkInDate || !checkOutDate || !roomId) {
      throw new Error('Missing booking details');
    }

    // 🕒 Combine date + time → ISO format
    const check_in = `${checkInDate}T${checkInTime || '00:00'}`;
    const check_out = `${checkOutDate}T${checkOutTime || '00:00'}`;

    // ✅ Check if room is available
    const isAvailable = await checkRoomAvailability(roomId, check_in, check_out);
    if (!isAvailable) {
      return { error: 'This room is already booked for the selected dates.' };
    }

    // ✅ Prepare booking data
    const bookingData = {
      user_id: user.$id,
      room_id: roomId,
      check_in,
      check_out,
    };

    // ✅ Create booking document in Appwrite
    await databases.createDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS,
      ID.unique(),
      bookingData
    );

    // ✅ Revalidate the /bookings page
    revalidatePath('/bookings');

    // ✅ Return success (client handles popup + redirect)
    return { success: true };

  } catch (error) {
    console.error('❌ Failed to book room:', error);
    return { error: 'Something went wrong while booking the room.' };
  }
}
