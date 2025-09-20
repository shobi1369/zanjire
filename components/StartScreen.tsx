import React, { useState } from 'react';
import type { GameMode, GameConfig, UserProfile, Difficulty } from '../types';

interface StartScreenProps {
  onStart: (mode: GameMode, difficulty?: Difficulty, startingWord?: string) => void;
  gameConfig: GameConfig | null;
  userProfile: UserProfile | null;
  isGuest: boolean;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, gameConfig, userProfile, isGuest }) => {
  const [isSelectingDifficulty, setIsSelectingDifficulty] = useState(false);
  const duelDisabled = isGuest || (userProfile && gameConfig && userProfile.tokens < gameConfig.duelTokenCost);
  
  const handleSoloStart = (difficulty: Difficulty) => {
      onStart('SOLO', difficulty);
  };

  return (
    <div className="text-center p-4 animate-fade-in-up">
      <h1 className="text-5xl font-black text-white mb-2">زنجیرشکن</h1>
      <p className="text-gray-400 mb-8">کلمات را به هم زنجیر کن تا نابودشان کنی!</p>
      
      {!isGuest && userProfile && gameConfig && (
        <div className="mb-6 bg-gray-700/50 px-4 py-2 rounded-lg inline-block">
            <span className="text-gray-300">توکن‌های شما: </span>
            <span className="font-bold text-yellow-300 text-xl">{userProfile.tokens.toLocaleString()}</span>
        </div>
      )}

      {/* Daily Challenge */}
      {gameConfig?.dailyChallenge && gameConfig.dailyChallenge.target && (
         <div className="mb-8 p-4 border-2 border-dashed border-yellow-400/50 bg-yellow-900/30 rounded-lg max-w-md mx-auto">
            <h3 className="text-xl font-bold text-yellow-300 mb-2">چالش روزانه!</h3>
            <p className="text-yellow-200/90 mb-4">{gameConfig.dailyChallenge.description}</p>
            <button
              onClick={() => onStart('SOLO', 'medium', gameConfig.dailyChallenge?.target)}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-lg transition-colors"
            >
              شروع چالش با کلمه‌ی "{gameConfig.dailyChallenge.target}"
            </button>
        </div>
      )}
      
      <div className="flex flex-col gap-4 max-w-sm mx-auto">
        {isSelectingDifficulty ? (
            <div className="flex flex-col gap-4 bg-gray-800/50 p-4 rounded-lg animate-fade-in">
                <h3 className="font-bold text-white mb-2">سطح سختی را انتخاب کنید</h3>
                <button onClick={() => handleSoloStart('easy')} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">آسان</button>
                <button onClick={() => handleSoloStart('medium')} className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">متوسط</button>
                <button onClick={() => handleSoloStart('hard')} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">سخت</button>
                <button onClick={() => setIsSelectingDifficulty(false)} className="text-sm text-gray-400 hover:text-white mt-2">بازگشت</button>
            </div>
        ) : (
             <button
                onClick={() => setIsSelectingDifficulty(true)}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300"
                >
                <span className="text-xl">بازی تک‌نفره</span>
                <p className="text-xs font-normal mt-1">رکورد خود را جابجا کن و به بالاترین امتیاز برس!</p>
            </button>
        )}
       
        <button
          onClick={() => onStart('DUEL')}
          disabled={duelDisabled}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <span className="text-xl">دوئل دونفره</span>
          <p className="text-xs font-normal mt-1">
            {isGuest 
              ? "برای فعال‌سازی ثبت‌نام کنید" 
              : `هزینه: ${gameConfig?.duelTokenCost || 10} توکن`
            }
          </p>
        </button>
      </div>
    </div>
  );
};

export default StartScreen;