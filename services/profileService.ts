import { ID, Query } from 'appwrite';
import { account, databases, APPWRITE_CONFIG } from './appwrite';
import { UserProfile, GameSession } from '../types';

const { databaseId, collections } = APPWRITE_CONFIG;

export const getOrCreateUserProfile = async (userId: string, username: string): Promise<UserProfile | null> => {
    try {
        // Try to get the profile
        const response = await databases.getDocument(databaseId, collections.profiles, userId);
        return response as unknown as UserProfile;
    } catch (error: any) {
        // If not found, create it
        if (error.code === 404) {
            try {
                const newProfile = await databases.createDocument(
                    databaseId,
                    collections.profiles,
                    userId, // Use Appwrite user ID as document ID
                    {
                        userId: userId,
                        username: username,
                        tokens: 100, // Starting tokens
                        isAdmin: false,
                    }
                );
                return newProfile as unknown as UserProfile;
            } catch (creationError) {
                console.error("Failed to create user profile:", creationError);
                return null;
            }
        }
        console.error("Failed to get user profile:", error);
        return null;
    }
};

export const getGameHistory = async (userId: string): Promise<GameSession[]> => {
    try {
        const response = await databases.listDocuments(
            databaseId,
            collections.gameSessions,
            [
                Query.equal('userId', userId),
                Query.orderDesc('$createdAt'),
                Query.limit(50)
            ]
        );
        return response.documents as unknown as GameSession[];
    } catch (error) {
        console.error("Failed to get game history:", error);
        return [];
    }
};
