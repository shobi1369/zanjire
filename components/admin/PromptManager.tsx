import React, { useState } from 'react';
import * as configService from '../../services/configService';
import { SaveIcon } from '../icons/Icons';
import { GameConfig } from '../../types';

interface PromptManagerProps {
    config: GameConfig;
    onConfigUpdate: (newConfig: GameConfig) => void;
}

const PromptManager: React.FC<PromptManagerProps> = ({ config, onConfigUpdate }) => {
    const [prompt, setPrompt] = useState<string>(config.systemPrompt);
    const [message, setMessage] = useState<string>('');

    const handleSave = async () => {
        const updatedConfig = await configService.updateGameConfig({ systemPrompt: prompt });
        if(updatedConfig) {
            onConfigUpdate(updatedConfig);
            setMessage('پرامپت با موفقیت ذخیره شد!');
            setTimeout(() => setMessage(''), 3000);
        } else {
            setMessage('خطا در ذخیره پرامپت.');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const handleReset = async () => {
        const updatedConfig = await configService.resetSystemPrompt();
         if(updatedConfig) {
            onConfigUpdate(updatedConfig);
            setPrompt(updatedConfig.systemPrompt);
            setMessage('پرامپت به حالت پیش‌فرض بازنشانی شد.');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-cyan-300">مدیریت پرامپت هوش مصنوعی</h2>
            <p className="text-sm text-gray-400">
                این متن، دستورالعمل سیستمی است که قبل از هر درخواست به Gemini API ارسال می‌شود.
            </p>
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-80 p-3 bg-gray-900 border border-gray-700 rounded-md font-mono text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                dir="ltr"
            />
            <div className="flex items-center gap-4">
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    <SaveIcon className="w-5 h-5"/>
                    ذخیره تغییرات
                </button>
                <button
                    onClick={handleReset}
                    className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    بازنشانی به پیش‌فرض
                </button>
                {message && <p className="text-green-400 animate-fade-in">{message}</p>}
            </div>
        </div>
    );
};

export default PromptManager;
