'use server';

import { cookies } from "next/headers";

export default async function destroySession() {
  try {
    const cookieStore = await cookies();

    // ✅ Delete the actual Appwrite session cookie
    cookieStore.delete('appwrite-session');

    return { success: true };
  } catch (error) {
    console.error('❌ Failed to destroy session:', error);
    return { error: 'Failed to log out' };
  }
}
