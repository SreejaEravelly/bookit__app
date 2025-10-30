'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { Query } from 'node-appwrite';
import { redirect } from 'next/navigation';

export default async function getMyRooms() {
  try {
    // ✅ Step 1: Access the session cookie correctly
    const cookieStore = cookies(); // ❌ no "await" needed here
    const sessionCookie = cookieStore.get('appwrite-session');

    // ✅ Step 2: Redirect if user not logged in
    if (!sessionCookie) {
      console.warn('⚠️ No session found. Redirecting to login...');
      redirect('/login');
    }

    // ✅ Step 3: Create a session-based client
    const { account, databases } = await createSessionClient(sessionCookie.value);

    // ✅ Step 4: Fetch user data
    const user = await account.get();

    // ✅ Step 5: Fetch rooms belonging to this user
    const response = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS,
      [Query.equal('user_id', user.$id)]
    );

    // ✅ Step 6: Always return a clean array
    return response?.documents || [];
  } catch (error) {
    console.error('❌ Failed to get user rooms:', error?.message || error);
    // Do NOT redirect on error — just return an empty list
    return [];
  }
}
