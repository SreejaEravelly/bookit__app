'use server';

import { createSessionClient } from '@/config/appwrite';
import { cookies } from 'next/headers';

export default async function checkAuth() {
  try {
    // ✅ Get session cookie
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('appwrite-session');

    if (!sessionCookie) {
      return { isAuthenticated: false };
    }

    // ✅ Verify the session with Appwrite
    const { account } = await createSessionClient(sessionCookie.value);
    const user = await account.get();

    return {
      isAuthenticated: true,
      user,
    };
  } catch (error) {
    console.error('❌ Auth check failed:', error);
    return { isAuthenticated: false };
  }
}
