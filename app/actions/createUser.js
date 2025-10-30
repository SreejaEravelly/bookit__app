'use server';

import { Client, Account, ID } from "appwrite";

export default async function createUser(prevState, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirm-password");

  // ✅ Basic validation
  if (!name || !email || !password || !confirmPassword) {
    return { error: "Please fill in all fields" };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters long" };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match" };
  }

  try {
    // ✅ Correct environment variable names
    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT) // ✅ Already set in .env
      .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT);   // ✅ Should match your .env

    const account = new Account(client);

    // ✅ Create new user in Appwrite Auth
    await account.create(ID.unique(), email, password, name);

    console.log(`✅ User created successfully: ${email}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Registration error:", error);
    return { error: error?.message || "Registration failed" };
  }
}
