'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';
import { Query } from 'node-appwrite';
import { redirect } from 'next/navigation';

export default async function getMyBookings() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('appwrite-session');

    // 🧩 If no session, redirect to login
    if (!sessionCookie) {
      redirect('/login');
    }

    const { account, databases } = await createSessionClient(sessionCookie.value);

    // 🧩 Get current user
    const user = await account.get();

    // 🧩 Fetch only bookings created by this user
    const response = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS,
      [Query.equal('user_id', user.$id)]
    );

    // ✅ Return user's bookings (empty array if none)
    return response?.documents || [];
  } catch (error) {
    console.error('❌ Failed to get user bookings:', error);
    // 🧩 Do not crash app — just return empty list
    return [];
  }
}
