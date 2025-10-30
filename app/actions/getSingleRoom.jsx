'use server';

import { createAdminClient } from '@/config/appwrite';

export default async function getSingleRoom(id) {
  if (!id) {
    console.warn('⚠️ getSingleRoom called without an ID — returning null');
    return null;
  }

  try {
    const { databases } = await createAdminClient();

    // ✅ Fetch single room by ID
    const room = await databases.getDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS,
      id
    );

    console.log(`✅ Room fetched successfully: ${room.$id} (${room.name})`);
    return room;
  } catch (error) {
    const message =
      error?.response?.message ||
      error?.message ||
      'Unknown error fetching room';

    console.error(`❌ Failed to fetch room with ID ${id}:`, message);
    return null;
  }
}
