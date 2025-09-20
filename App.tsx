import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingScreen from './components/LandingScreen';
import PublicLandingScreen from './components/PublicLandingScreen';

const AppContent: React.FC = () => {
    const { user, isGuest, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-white text-xl">در حال بارگذاری...</p>
            </div>
        );
    }
    
    // If user is logged in OR has chosen to be a guest, show the main app interface.
    // The LandingScreen itself will adapt based on whether it's a real user or a guest.
    if (user || isGuest) {
        return <LandingScreen />;
    }

    // For brand new visitors who are not logged in and not guests.
    return <PublicLandingScreen />;
};


const App: React.FC = () => {
    return (
        <AuthProvider>
            <div className="bg-gray-900 text-white min-h-screen font-sans p-4 flex flex-col">
                <div className="container mx-auto max-w-4xl flex-grow flex flex-col">
                    <AppContent />
                </div>
            </div>
        </AuthProvider>
    );
};

export default App;
