import { Client, Databases, Account, Storage } from 'node-appwrite';

// ✅ Admin Client (used in server actions like createSession)
const createAdminClient = async () => {
  const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT)
    .setKey(process.env.APPWRITE_API_KEY); // Must be a Server API Key (not client key)

  return {
    account: new Account(client),
    databases: new Databases(client),
    storage: new Storage(client),
  };
};

// ✅ Session Client (used after login for logged-in user)
const createSessionClient = async (session) => {
  const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT);

  if (session) {
    client.setSession(session); // ✅ This line correctly sets the user's session
  }

  return {
    account: new Account(client),
    databases: new Databases(client),
  };
};

export { createAdminClient, createSessionClient };
