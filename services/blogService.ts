import { ID, Query } from 'appwrite';
import { databases, APPWRITE_CONFIG } from './appwrite';
import { BlogPost } from '../types';

const { databaseId, collections } = APPWRITE_CONFIG;

export const getPosts = async (): Promise<BlogPost[]> => {
    try {
        const response = await databases.listDocuments(
            databaseId,
            collections.blogPosts,
            [Query.orderDesc('$createdAt')]
        );
        return response.documents as unknown as BlogPost[];
    } catch (error) {
        console.error("Failed to fetch blog posts:", error);
        return [];
    }
};

export const addPost = async (post: Omit<BlogPost, '$id' | 'createdAt'>): Promise<BlogPost | null> => {
    try {
        const response = await databases.createDocument(
            databaseId,
            collections.blogPosts,
            ID.unique(),
            {
                ...post,
                createdAt: new Date().toISOString(),
            }
        );
        return response as unknown as BlogPost;
    } catch (error) {
        console.error("Failed to add post:", error);
        return null;
    }
};

export const updatePost = async (postId: string, data: Partial<Omit<BlogPost, '$id' | 'createdAt'>>): Promise<BlogPost | null> => {
    try {
        const response = await databases.updateDocument(
            databaseId,
            collections.blogPosts,
            postId,
            data
        );
        return response as unknown as BlogPost;
    } catch (error) {
        console.error("Failed to update post:", error);
        return null;
    }
};

export const deletePost = async (postId: string): Promise<boolean> => {
    try {
        await databases.deleteDocument(
            databaseId,
            collections.blogPosts,
            postId
        );
        return true;
    } catch (error) {
        console.error("Failed to delete post:", error);
        return false;
    }
};
