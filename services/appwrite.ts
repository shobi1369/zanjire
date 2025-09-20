import { Client, Account, Databases, Functions } from 'appwrite';

// --- IMPORTANT ---
// PLEASE FILL IN YOUR APPWRITE PROJECT DETAILS HERE
const APPWRITE_ENDPOINT = 'https://cloud.appwrite.io/v1'; // Your Appwrite Endpoint
const APPWRITE_PROJECT_ID = '68cdc7d4002a28af6353'; // Your Appwrite Project ID

// --- Database & Collection IDs ---
// You need to create these in your Appwrite console
export const APPWRITE_CONFIG = {
    databaseId: 'gameDB', // ID of your database
    collections: {
        profiles: 'profiles',         // Collection for user profiles
        gameSessions: 'game_sessions', // Collection for game history
        blogPosts: 'blog_posts',         // Collection for blog posts
        gameConfig: 'game_config',       // Collection for global game config
    },
};

/*
--- SETUP GUIDE ---
1. Create a new Appwrite project.
2. Under "Databases", create a new database with ID: `gameDB`.
3. Inside `gameDB`, create the following collections with the specified IDs and attributes:

  a. Collection ID: `profiles`
     - `userId` (string, required)
     - `username` (string, required)
     - `tokens` (integer, required, default: 100)
     Permissions: Let users create/read/update/delete their own documents.

  b. Collection ID: `game_sessions`
     - `userId` (string, required)
     - `mode` (string, required)
     - `finalScore` (integer, required)
     - `chainLength` (integer, required)
     - `moves` (string, size: 10000)
     - `createdAt` (string, required)
     Permissions: Let users create/read/update/delete their own documents.

  c. Collection ID: `blog_posts`
     - `title` (string, required)
     - `content` (string, size: 10000, required)
     - `createdAt` (string, required)
     Permissions: Public (read), Admin/Team (write).

  d. Collection ID: `game_config` (This should have only ONE document)
     - `startingWords` (string array, required)
     - `systemPrompt` (string, size: 10000, required)
     - `duelTokenCost` (integer, required)
     Permissions: Public (read), Admin/Team (write).
*/

const client = new Client();

client
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const functions = new Functions(client);

export { ID } from 'appwrite';
