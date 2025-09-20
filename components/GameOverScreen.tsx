import React from 'react';
import type { GameState, UserProfile } from '../types';
import HistoryLog from './HistoryLog';

interface GameOverScreenProps {
  gameState: GameState;
  userProfile: UserProfile | null;
  onRestart: () => void;
  isGuestDemo?: boolean;
  onGuestGameEnd?: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ gameState, userProfile, onRestart, isGuestDemo = false, onGuestGameEnd }) => {
  const { gameOverReason, chain, bankedScore, scores } = gameState;
  const finalScore = bankedScore + scores.p1;
  const tokensEarned = Math.floor(finalScore / 100);

  return (
    <div className="text-center p-4 bg-gray-800/50 rounded-lg animate-fade-in-up">
      <h2 className="text-4xl font-bold text-red-400 mb-2">بازی تمام شد!</h2>
      <p className="text-gray-300 mb-4">{gameOverReason}</p>
      
      <div className="bg-gray-900/50 p-4 rounded-lg mb-6">
        <span className="text-gray-400 text-sm">امتیاز نهایی شما</span>
        <p className="text-5xl font-black text-cyan-300">{finalScore.toLocaleString()}</p>
         <p className="text-sm text-gray-400 mt-1">طولانی‌ترین زنجیره: {chain.length}</p>
         {!isGuestDemo && tokensEarned > 0 && (
             <p className="text-sm text-yellow-300 mt-2 animate-pulse">+{tokensEarned.toLocaleString()} توکن کسب کردید!</p>
         )}
      </div>

      {isGuestDemo ? (
          <div className="bg-green-900/50 p-4 rounded-lg">
            <p className="font-bold text-green-300 mb-2">از دمو لذت بردید؟</p>
            <p className="text-sm text-green-200 mb-4">برای ذخیره امتیازات و بازی دوباره، ثبت‌نام کنید یا وارد شوید!</p>
            <button
                onClick={onGuestGameEnd}
                className="w-full max-w-sm mx-auto bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transform transition-transform"
            >
                ثبت‌نام / ورود
            </button>
          </div>
      ) : (
        <button
            onClick={onRestart}
            className="w-full max-w-sm mx-auto bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300"
        >
            بازی دوباره
        </button>
      )}

      <HistoryLog chain={chain} defaultOpen={true} />
    </div>
  );
};

export default GameOverScreen;
