// FIX: Create AdminScreen.tsx component as a dashboard for administrative tasks.

import React, { useState, useEffect } from 'react';
import PromptManager from './PromptManager';
import GameManager from './GameManager';
import UserManager from './UserManager';
import BlogManager from './BlogManager';
import TournamentManager from './TournamentManager';
import * as configService from '../../services/configService';
import { GameConfig } from '../../types';
import { AiIcon, BlogIcon, DashboardIcon, GameIcon, UsersIcon, TournamentIcon } from '../icons/Icons';

type AdminView = 'dashboard' | 'prompt' | 'game' | 'users' | 'blog' | 'tournaments';

const AdminScreen: React.FC = () => {
    const [view, setView] = useState<AdminView>('dashboard');
    const [config, setConfig] = useState<GameConfig | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchConfig = async () => {
            const gameConfig = await configService.getGameConfig();
            setConfig(gameConfig);
            setLoading(false);
        };
        fetchConfig();
    }, []);

    const handleConfigUpdate = (newConfig: GameConfig) => {
        setConfig(newConfig);
    };

    const renderContent = () => {
        if (loading) return <p>در حال بارگذاری تنظیمات...</p>;
        if (!config) return <p>خطا در بارگذاری تنظیمات بازی. لطفا از صحت تنظیمات در پنل Appwrite اطمینان حاصل کنید.</p>;

        switch (view) {
            case 'prompt':
                return <PromptManager config={config} onConfigUpdate={handleConfigUpdate} />;
            case 'game':
                return <GameManager config={config} onConfigUpdate={handleConfigUpdate} />;
            case 'users':
                return <UserManager />;
            case 'blog':
                return <BlogManager />;
            case 'tournaments':
                return <TournamentManager />;
            case 'dashboard':
            default:
                return <p>به پنل مدیریت خوش آمدید. از منوی کنار یک گزینه را انتخاب کنید.</p>;
        }
    };

    const NavButton: React.FC<{
        label: string;
        viewName: AdminView;
        icon: React.ReactNode;
    }> = ({ label, viewName, icon }) => (
        <button
            onClick={() => setView(viewName)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg text-right transition-colors ${
                view === viewName ? 'bg-purple-600 text-white' : 'hover:bg-gray-700 text-gray-300'
            }`}
        >
            {icon}
            <span className="font-semibold">{label}</span>
        </button>
    );

    return (
        <div className="flex flex-col md:flex-row gap-6 h-full">
            <nav className="w-full md:w-64 flex-shrink-0 bg-gray-900/50 p-4 rounded-lg flex flex-col gap-2">
                <NavButton label="داشبورد" viewName="dashboard" icon={<DashboardIcon className="w-5 h-5" />} />
                <NavButton label="مدیریت پرامپت" viewName="prompt" icon={<AiIcon className="w-5 h-5" />} />
                <NavButton label="مدیریت بازی" viewName="game" icon={<GameIcon className="w-5 h-5" />} />
                <NavButton label="مدیریت بلاگ" viewName="blog" icon={<BlogIcon className="w-5 h-5" />} />
                <NavButton label="مدیریت کاربران" viewName="users" icon={<UsersIcon className="w-5 h-5" />} />
                <NavButton label="تورنومنت‌ها" viewName="tournaments" icon={<TournamentIcon className="w-5 h-5" />} />
            </nav>
            <div className="flex-grow bg-gray-900/50 p-6 rounded-lg overflow-y-auto">
                {renderContent()}
            </div>
        </div>
    );
};

export default AdminScreen;
