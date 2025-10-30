'use server';

import { createAdminClient } from '@/config/appwrite';

export default async function getAllRooms() {
  try {
    const { databases } = await createAdminClient();

    // ✅ Get ALL rooms from your rooms collection
    const response = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS
    );

    console.log("✅ Total rooms fetched:", response.documents.length);
    return response.documents;
  } catch (error) {
    console.error('❌ Failed to get rooms:', error);
    return [];
  }
}
