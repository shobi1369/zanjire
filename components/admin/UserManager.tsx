
import React, { useState, useEffect } from 'react';
import { databases } from '../../services/appwrite';
import { APPWRITE_CONFIG } from '../../services/appwrite';
import { UserProfile } from '../../types';
import { Query } from 'appwrite';

const UserManager: React.FC = () => {
    const [profiles, setProfiles] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                // FIX: Appwrite queries are now available.
                const response = await databases.listDocuments(
                    APPWRITE_CONFIG.databaseId,
                    APPWRITE_CONFIG.collections.profiles,
                    [Query.limit(100)] // Fetch up to 100 profiles
                );
                setProfiles(response.documents as unknown as UserProfile[]);
            } catch (error) {
                console.error("Failed to fetch user profiles:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfiles();
    }, []);

    if (loading) {
        return <p>در حال بارگذاری لیست کاربران...</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-cyan-300">مدیریت کاربران</h2>
            
            {profiles.length === 0 ? (
                <p className="text-gray-400">هیچ کاربری یافت نشد.</p>
            ) : (
                <div className="max-h-96 overflow-y-auto space-y-2 pr-2">
                    <div className="grid grid-cols-3 gap-4 font-bold text-gray-400 p-2 border-b border-gray-700">
                        <span>نام کاربری</span>
                        <span>شناسه کاربر</span>
                        <span className="text-left">توکن‌ها</span>
                    </div>
                    {profiles.map(profile => (
                        <div key={profile.userId} className="grid grid-cols-3 gap-4 items-center bg-gray-700/50 p-3 rounded-lg text-sm">
                            <span className="font-semibold text-white">{profile.username}</span>
                            <span className="font-mono text-xs text-gray-300">{profile.userId}</span>
                            <span className="font-bold text-yellow-300 text-left">{profile.tokens.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserManager;
