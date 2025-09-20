import React, { useState, useEffect } from 'react';
import { GameSession } from '../types';
import * as profileService from '../services/profileService';
import { useAuth } from '../context/AuthContext';
import { UserIcon } from './icons/Icons';

const ProfileScreen: React.FC = () => {
    const { userProfile, user } = useAuth();
    const [history, setHistory] = useState<GameSession[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            const fetchHistory = async () => {
                setLoading(true);
                const gameHistory = await profileService.getGameHistory(user.$id);
                setHistory(gameHistory);
                setLoading(false);
            };
            fetchHistory();
        }
    }, [user]);

    if (!userProfile) {
        return <div className="text-center p-8">در حال بارگذاری پروفایل...</div>;
    }

    return (
        <div className="animate-fade-in-up">
            <div className="flex flex-col items-center gap-3 mb-6 border-b border-gray-700 pb-4">
                <UserIcon className="w-16 h-16 text-cyan-300" />
                <h2 className="text-2xl font-bold">{userProfile.username}</h2>
                <div className="bg-gray-700/50 px-4 py-2 rounded-lg">
                    <span className="text-gray-300">توکن‌ها: </span>
                    <span className="font-bold text-yellow-300 text-xl">{userProfile.tokens.toLocaleString()}</span>
                </div>
            </div>

            <h3 className="font-bold text-lg mb-4 text-purple-300">تاریخچه بازی‌ها</h3>
            {loading ? (
                 <p className="text-center text-gray-400">در حال بارگذاری تاریخچه...</p>
            ) : history.length === 0 ? (
                <p className="text-center text-gray-400">هنوز هیچ بازی‌ای انجام نداده‌ای.</p>
            ) : (
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-2">
                    {history.map(session => (
                        <div key={session.$id} className="bg-gray-700/50 p-3 rounded-lg flex justify-between items-center">
                           <div>
                                <span className={`font-bold ${session.mode === 'SOLO' ? 'text-green-400' : 'text-purple-400'}`}>
                                    {session.mode === 'SOLO' ? 'تک‌نفره' : 'دوئل'}
                                </span>
                                <p className="text-xs text-gray-400">{new Date(session.createdAt).toLocaleString('fa-IR')}</p>
                           </div>
                           <div className="text-right">
                               <p className="font-bold text-xl text-cyan-300">{session.finalScore.toLocaleString()} <span className="text-sm text-gray-400">امتیاز</span></p>
                               <p className="text-xs text-gray-400">طول زنجیره: {session.chainLength}</p>
                           </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProfileScreen;
