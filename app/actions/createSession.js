'use server';

import { createAdminClient } from '@/config/appwrite';
import { cookies } from 'next/headers';

export default async function createSession(prevState, formData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (!email || !password) {
    return { error: 'Please fill out all fields' };
  }

  try {
    const { account } = await createAdminClient();

    // ✅ Create an Appwrite email/password session
    const session = await account.createEmailPasswordSession(email, password);

    // ✅ Correct way to set cookies in Next.js 14+
    const cookieStore = await cookies();
    cookieStore.set('appwrite-session', session.secret, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
    });

    return { success: true };
  } catch (error) {
    console.error('❌ Login failed:', error);
    return { error: error.message || 'Login failed' };
  }
}
