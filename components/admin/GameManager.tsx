import React, { useState } from 'react';
import * as configService from '../../services/configService';
import { GameConfig, Difficulty } from '../../types';
import { SaveIcon, TrashIcon, PlusCircleIcon } from '../icons/Icons';

interface GameManagerProps {
    config: GameConfig;
    onConfigUpdate: (newConfig: GameConfig) => void;
}

const WordListManager: React.FC<{
    words: string[];
    onWordsChange: (words: string[]) => void;
}> = ({ words, onWordsChange }) => {
    const [newWord, setNewWord] = useState('');

    const addWord = () => {
        if (newWord.trim() && !words.includes(newWord.trim())) {
            onWordsChange([...words, newWord.trim()]);
            setNewWord('');
        }
    };

    const removeWord = (wordToRemove: string) => {
        onWordsChange(words.filter(word => word !== wordToRemove));
    };

    return (
        <div>
            <div className="flex gap-2 mb-2">
                <input
                    type="text"
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    placeholder="کلمه جدید..."
                    className="flex-grow p-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button onClick={addWord} className="flex-shrink-0 flex items-center gap-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-3 rounded-lg text-sm">
                    <PlusCircleIcon className="w-5 h-5" /> افزودن
                </button>
            </div>
            <div className="max-h-32 overflow-y-auto space-y-2 pr-2 bg-gray-900/50 p-2 rounded-md">
                {words.map(word => (
                    <div key={word} className="flex justify-between items-center bg-gray-800 p-2 rounded-md">
                        <span>{word}</span>
                        <button onClick={() => removeWord(word)} className="text-red-500 hover:text-red-400">
                            <TrashIcon className="w-5 h-5"/>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const GameManager: React.FC<GameManagerProps> = ({ config, onConfigUpdate }) => {
    const [startingWords, setStartingWords] = useState<Record<Difficulty, string[]>>(config.startingWords);
    const [difficultySettings, setDifficultySettings] = useState(config.difficultySettings);
    const [duelCost, setDuelCost] = useState<number>(config.duelTokenCost);
    const [dailyTarget, setDailyTarget] = useState<string>(config.dailyChallenge?.target || '');
    const [dailyDesc, setDailyDesc] = useState<string>(config.dailyChallenge?.description || '');
    const [message, setMessage] = useState<string>('');
    const [activeTab, setActiveTab] = useState<Difficulty>('easy');
    
    const handleSave = async () => {
        const updatedConfigData = {
            startingWords,
            difficultySettings,
            duelTokenCost: Number(duelCost),
            dailyChallenge: {
                target: dailyTarget.trim(),
                description: dailyDesc.trim(),
            }
        };

        const updatedConfig = await configService.updateGameConfig(updatedConfigData);
        if (updatedConfig) {
            onConfigUpdate(updatedConfig);
            setMessage('تنظیمات بازی با موفقیت ذخیره شد!');
            setTimeout(() => setMessage(''), 3000);
        } else {
             setMessage('خطا در ذخیره تنظیمات.');
             setTimeout(() => setMessage(''), 3000);
        }
    };
    
    const handleWordsChange = (difficulty: Difficulty, words: string[]) => {
        setStartingWords(prev => ({...prev, [difficulty]: words}));
    };
    
    const handleTimerChange = (difficulty: Difficulty, duration: number) => {
        setDifficultySettings(prev => ({
            ...prev,
            [difficulty]: { ...prev[difficulty], timerDuration: duration }
        }));
    };

    return (
        <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-cyan-300">مدیریت تنظیمات بازی</h2>
            
            {/* Duel Cost & Daily Challenge */}
            <div className="bg-gray-800/50 p-4 rounded-lg">
                 <h3 className="text-lg font-bold text-gray-200 mb-3">تنظیمات عمومی</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="duelCost" className="block text-sm font-medium text-gray-300 mb-1">هزینه (توکن) برای ورود به دوئل</label>
                        <input
                            id="duelCost"
                            type="number"
                            value={duelCost}
                            onChange={(e) => setDuelCost(Number(e.target.value))}
                            className="w-full p-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="dailyTarget" className="block text-sm font-medium text-gray-300 mb-1">کلمه شروع چالش روزانه</label>
                        <input
                            id="dailyTarget"
                            type="text"
                            value={dailyTarget}
                            onChange={(e) => setDailyTarget(e.target.value)}
                            placeholder="مثال: غرور"
                            className="w-full p-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="dailyDesc" className="block text-sm font-medium text-gray-300 mb-1">توضیحات چالش روزانه</label>
                        <input
                            id="dailyDesc"
                            type="text"
                            value={dailyDesc}
                            onChange={(e) => setDailyDesc(e.target.value)}
                            placeholder="مثال: امروز مفاهیم انتزاعی را نابود می‌کنیم!"
                            className="w-full p-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                </div>
            </div>

            {/* Difficulty Settings */}
            <div>
                 <h3 className="text-lg font-bold text-gray-200 mb-3">تنظیمات درجه سختی</h3>
                <div className="flex border-b border-gray-700 mb-4">
                    {(['easy', 'medium', 'hard'] as Difficulty[]).map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 font-semibold ${activeTab === tab ? 'border-b-2 border-purple-500 text-white' : 'text-gray-400'}`}>
                            {tab === 'easy' ? 'آسان' : tab === 'medium' ? 'متوسط' : 'سخت'}
                        </button>
                    ))}
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded-lg">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-300 mb-1">زمان تایمر (ثانیه)</label>
                        <input
                            type="number"
                            value={difficultySettings[activeTab].timerDuration}
                            onChange={(e) => handleTimerChange(activeTab, Number(e.target.value))}
                            className="w-full p-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">کلمات شروع</label>
                        <WordListManager
                            words={startingWords[activeTab]}
                            onWordsChange={(words) => handleWordsChange(activeTab, words)}
                        />
                    </div>
                </div>
            </div>

             <div className="flex items-center gap-4 mt-4">
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    <SaveIcon className="w-5 h-5"/>
                    ذخیره تمام تنظیمات
                </button>
                {message && <p className="text-green-400 animate-fade-in">{message}</p>}
            </div>
        </div>
    );
};

export default GameManager;