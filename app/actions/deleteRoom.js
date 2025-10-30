'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { Query } from 'node-appwrite';

export default async function deleteRoom(roomId) {
  try {
    // ✅ Await cookies() before using
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('appwrite-session');

    if (!sessionCookie) {
      return { error: 'User not logged in' };
    }

    // ✅ Create Appwrite client using session cookie
    const { account, databases } = await createSessionClient(sessionCookie.value);

    // ✅ Get logged-in user
    const user = await account.get();
    const userId = user.$id;

    // ✅ Confirm that this room belongs to this user
    const { documents } = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS,
      [
        Query.equal('$id', roomId),
        Query.equal('user_id', userId),
      ]
    );

    if (!documents || documents.length === 0) {
      return { error: 'Room not found or not authorized to delete' };
    }

    // ✅ Delete the room
    await databases.deleteDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS,
      roomId
    );

    // ✅ Revalidate UI
    revalidatePath('/rooms/my', 'layout');
    revalidatePath('/', 'layout');

    return { success: true };
  } catch (error) {
    console.error('❌ Failed to delete room:', error);
    return { error: error?.message || 'Failed to delete room' };
  }
}
