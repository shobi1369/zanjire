import React, { useState } from 'react';
import { Tournament } from '../../types';
import { PlusCircleIcon } from '../icons/Icons';

const mockTournaments: Tournament[] = [
    { id: '1', title: 'تورنومنت افتتاحیه', description: 'اولین تورنومنت رسمی زنجیرشکن با جوایز ویژه.', startDate: '۱۴۰۳/۰۵/۱۰', status: 'Finished' },
    { id: '2', title: 'چالش کلمات مفهومی', description: 'تورنومنتی با تمرکز بر روی کلمات انتزاعی و مفهومی.', startDate: '۱۴۰۳/۰۶/۱۵', status: 'Active' },
    { id: '3', title: 'ماراتن آخر هفته', description: 'یک رقابت سریع و نفس‌گیر در آخر هفته.', startDate: '۱۴۰۳/۰۷/۰۱', status: 'Upcoming' },
];


const TournamentManager: React.FC = () => {
    const [tournaments, setTournaments] = useState<Tournament[]>(mockTournaments);

    const getStatusColor = (status: Tournament['status']) => {
        switch (status) {
            case 'Active': return 'bg-green-500';
            case 'Finished': return 'bg-gray-500';
            case 'Upcoming': return 'bg-yellow-500';
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-cyan-300">مدیریت تورنومنت‌ها</h2>
                 <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
                    <PlusCircleIcon className="w-5 h-5"/> ایجاد تورنومنت
                </button>
            </div>
             <div className="bg-yellow-900/50 border border-yellow-700 text-yellow-300 text-sm p-3 rounded-lg">
                <strong>توجه:</strong> مدیریت تورنومنت نیازمند سرور و پایگاه داده است. این بخش در حال حاضر فقط یک نمونه نمایشی (Mock) است و داده‌ها ذخیره نمی‌شوند.
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {tournaments.map(t => (
                    <div key={t.id} className="bg-gray-700/50 p-4 rounded-lg">
                         <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg text-white">{t.title}</h3>
                                <p className="text-xs text-gray-400">تاریخ شروع: {t.startDate}</p>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full text-white ${getStatusColor(t.status)}`}>
                                {t.status === 'Active' ? 'فعال' : t.status === 'Finished' ? 'پایان یافته' : 'آینده'}
                            </span>
                        </div>
                        <p className="text-gray-300 mt-2 text-sm">{t.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TournamentManager;
