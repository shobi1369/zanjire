import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import GameFlow from './GameFlow';
import ProfileScreen from './ProfileScreen';
import BlogScreen from './BlogScreen';
import AdminScreen from './admin/AdminScreen';
import { GameConfig } from '../types';
import * as configService from '../services/configService';

type View = 'game' | 'profile' | 'blog' | 'admin';

const LandingScreen: React.FC = () => {
    const { userProfile, logout, isGuest } = useAuth();
    const [view, setView] = useState<View>('game');
    const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);

     useEffect(() => {
        const fetchConfig = async () => {
            const config = await configService.getGameConfig();
            setGameConfig(config);
        };
        fetchConfig();
    }, []);

    const NavButton: React.FC<{
        label: string;
        viewName: View;
        isAdmin?: boolean;
        isGuestOnly?: boolean;
    }> = ({ label, viewName, isAdmin = false, isGuestOnly = false }) => {
        if (isAdmin && !userProfile?.isAdmin) return null;
        if (isGuest && isGuestOnly) return null;

        return (
            <button
                onClick={() => setView(viewName)}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                    view === viewName ? 'bg-purple-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                }`}
            >
                {label}
            </button>
        );
    };

    const renderContent = () => {
        switch (view) {
            case 'profile':
                return <ProfileScreen />;
            case 'blog':
                return <BlogScreen />;
            case 'admin':
                return userProfile?.isAdmin ? <AdminScreen /> : <p>Access Denied.</p>;
            case 'game':
            default:
                return <GameFlow gameConfig={gameConfig} />;
        }
    };
    
    return (
        <div className="flex flex-col h-full">
             <header className="flex justify-between items-center mb-4 p-3 bg-gray-900/50 rounded-lg">
                <div className="flex items-center gap-4">
                   <NavButton label="بازی" viewName="game" />
                   <NavButton label="پروفایل" viewName="profile" isGuestOnly={true} />
                   <NavButton label="بلاگ" viewName="blog" />
                   <NavButton label="پنل ادمین" viewName="admin" isAdmin={true} isGuestOnly={true}/>
                </div>

                {isGuest ? (
                     <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-300">شما مهمان هستید</span>
                        <button
                            onClick={logout} // This will reset guest status and show AuthLayout
                            className="text-sm bg-green-600 hover:bg-green-700 text-white font-bold py-1 px-3 rounded-md"
                        >
                            ورود / ثبت‌نام
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-300">
                            خوش آمدی، <span className="font-bold text-cyan-300">{userProfile?.username}</span>
                        </span>
                        <button
                            onClick={logout}
                            className="text-sm bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-md"
                        >
                            خروج
                        </button>
                    </div>
                )}
            </header>
            <main className="flex-grow bg-gray-800/50 p-6 rounded-lg overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

export default LandingScreen;
