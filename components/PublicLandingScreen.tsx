import React, { useState, useEffect } from 'react';
import GameFlow from './GameFlow';
import AuthLayout from './auth/AuthLayout';
import * as configService from '../services/configService';
import * as blogService from '../services/blogService';
import { GameConfig, BlogPost, Tournament } from '../types';
import { BlogIcon, TournamentIcon } from './icons/Icons';

// Mock data for tournaments as it's not in the DB yet
const mockTournaments: Tournament[] = [
    { id: '2', title: 'چالش کلمات مفهومی', description: 'تورنومنتی با تمرکز بر روی کلمات انتزاعی و مفهومی.', startDate: '۱۴۰۳/۰۶/۱۵', status: 'Active' },
    { id: '3', title: 'ماراتن آخر هفته', description: 'یک رقابت سریع و نفس‌گیر در آخر هفته.', startDate: '۱۴۰۳/۰۷/۰۱', status: 'Upcoming' },
];

const PublicLandingScreen: React.FC = () => {
    const [demoFinished, setDemoFinished] = useState(false);
    const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);
    const [posts, setPosts] = useState<BlogPost[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const [config, blogPosts] = await Promise.all([
                configService.getGameConfig(),
                blogService.getPosts(),
            ]);
            setGameConfig(config);
            setPosts(blogPosts.slice(0, 3)); // Show latest 3 posts
        };
        fetchData();
    }, []);

    const GameSection = () => (
        <div className="bg-gray-800/50 p-6 rounded-lg mb-8">
            {demoFinished ? (
                <div>
                     <h2 className="text-2xl font-bold text-center text-green-400 mb-4">دمو تمام شد! برای ادامه وارد شوید.</h2>
                     <AuthLayout />
                </div>
            ) : (
                <GameFlow gameConfig={gameConfig} isGuestDemo={true} onGuestGameEnd={() => setDemoFinished(true)} />
            )}
        </div>
    );

    return (
        <div className="animate-fade-in flex flex-col gap-8">
            <header className="text-center">
                <h1 className="text-6xl font-black text-white mb-2">به زنجیرشکن خوش آمدید!</h1>
                <p className="text-gray-400 text-lg">یک دور بازی کنید و خلاقیت خود را بسنجید.</p>
            </header>
            
            <GameSection />
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* How to Play Section */}
                <div className="bg-gray-900/50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-cyan-300 mb-3">چطور بازی کنیم؟</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li>۱. یک کلمه به شما نمایش داده می‌شود (مثلا: <span className="font-bold text-white">کاغذ</span>).</li>
                        <li>۲. شما باید کلمه‌ای بنویسید که آن را نابود یا خنثی کند (مثلا: <span className="font-bold text-white">آتش</span>).</li>
                        <li>۳. کلمه شما به هدف بعدی تبدیل می‌شود. حالا باید آتش را نابود کنید!</li>
                        <li>۴. زنجیره را تا جایی که می‌توانید ادامه دهید. پاسخ‌های خلاقانه امتیاز بیشتری دارند!</li>
                    </ul>
                </div>

                {/* Blog Section */}
                <div className="bg-gray-900/50 p-6 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                         <BlogIcon className="w-6 h-6 text-purple-400" />
                         <h3 className="text-xl font-bold text-purple-300">آخرین اخبار</h3>
                    </div>
                     <div className="space-y-3">
                        {posts.map(post => (
                            <div key={post.$id} className="bg-gray-800 p-3 rounded-md">
                                <h4 className="font-bold text-white">{post.title}</h4>
                                <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString('fa-IR')}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

             {/* Tournaments Section */}
            <div className="bg-gray-900/50 p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                    <TournamentIcon className="w-6 h-6 text-yellow-400" />
                    <h3 className="text-xl font-bold text-yellow-300">تورنومنت‌های فعال</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    {mockTournaments.map(t => (
                        <div key={t.id} className="bg-gray-800 p-4 rounded-md">
                            <div className="flex justify-between items-center mb-1">
                                <h4 className="font-bold text-white">{t.title}</h4>
                                <span className={`text-xs px-2 py-1 rounded-full ${t.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`}>{t.status === 'Active' ? 'فعال' : 'آینده'}</span>
                            </div>
                            <p className="text-sm text-gray-400">{t.description}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default PublicLandingScreen;
