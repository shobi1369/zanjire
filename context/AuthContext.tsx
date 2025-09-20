import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { account, ID } from '../services/appwrite';
import { Models } from 'appwrite';
import { UserProfile, AuthContextType } from '../types';
import * as profileService from '../services/profileService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [isGuest, setIsGuest] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkSession = async () => {
            try {
                const currentUser = await account.get();
                setUser(currentUser);
                const profile = await profileService.getOrCreateUserProfile(currentUser.$id, currentUser.name);
                setUserProfile(profile);
            } catch (error) {
                // Not logged in
                setUser(null);
                setUserProfile(null);
            } finally {
                setIsLoading(false);
            }
        };
        checkSession();
    }, []);

    const login = async (email: string, password: string) => {
        await account.createEmailPasswordSession(email, password);
        const currentUser = await account.get();
        setUser(currentUser);
        const profile = await profileService.getOrCreateUserProfile(currentUser.$id, currentUser.name);
        setUserProfile(profile);
        setIsGuest(false); // No longer a guest
    };

    const register = async (email: string, password: string, name: string) => {
        await account.create(ID.unique(), email, password, name);
        // After creating account, log them in
        await login(email, password);
    };
    
    const logout = async () => {
        try {
            await account.deleteSession('current');
        } catch (error) {
            console.log("No active session to delete or error:", error);
        }
        setUser(null);
        setUserProfile(null);
        setIsGuest(false);
    };

    const loginAsGuest = () => {
        setUser(null);
        setUserProfile(null);
        setIsGuest(true);
    };

    const value = { user, userProfile, isGuest, login, logout, register, loginAsGuest, isLoading };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
