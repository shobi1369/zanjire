import React, { useState, useEffect, useRef } from 'react';
import type { GameState, GameConfig } from '../types';
import { GameStatus } from '../types';
import Timer from './Timer';
// FIX: Changed import path to be relative
import { StarIcon, CheckCircleIcon, XCircleIcon } from './icons/Icons';
import HistoryLog from './HistoryLog';

interface GameScreenProps {
  gameState: GameState;
  gameConfig: GameConfig | null;
  onSubmit: (answer: string) => void;
  onBank: () => void;
  onRisk: () => void;
}

const BankOrRiskPrompt: React.FC<{ onBank: () => void; onRisk: () => void; currentChainScore: number; totalScore: number }> = ({ onBank, onRisk, currentChainScore, totalScore }) => (
    <div className="text-center p-4 bg-gray-700/50 rounded-lg animate-fade-in-up">
        <h3 className="text-2xl font-bold text-yellow-300 mb-2">نقطه تصمیم!</h3>
        <p className="text-gray-300 mb-4">
            شما زنجیره ۳تایی ساختید! امتیاز این زنجیره
            <span className="font-bold text-white mx-1">{currentChainScore.toLocaleString()}</span>
            است.
        </p>
         <p className="text-gray-300 mb-6">امتیاز کل شما به <span className="font-bold text-white mx-1">{totalScore.toLocaleString()}</span> رسیده است.</p>
        <div className="flex flex-col gap-4">
            <button
                onClick={onBank}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300"
            >
                <span className="text-lg">ذخیره امتیاز (Bank)</span>
                <p className="text-xs font-normal">امتیازتان را ذخیره کرده و زنجیره را از نو شروع کنید.</p>
            </button>
            <button
                onClick={onRisk}
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300"
            >
                 <span className="text-lg">ریسک برای جایزه بزرگتر</span>
                 <p className="text-xs font-normal">ادامه دهید و برای ۳ حرکت بعدی امتیاز ۱.۵ برابر بگیرید!</p>
            </button>
        </div>
    </div>
);

const GameScreen: React.FC<GameScreenProps> = ({ gameState, gameConfig, onSubmit, onBank, onRisk }) => {
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (gameState.status === GameStatus.PLAYING) {
        inputRef.current?.focus();
    }
  }, [gameState.currentTarget, gameState.status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() && !isLoading) {
      setIsLoading(true);
      onSubmit(answer.trim());
      setAnswer('');
    }
  };
  
  useEffect(() => {
    if (gameState.lastAnswerFeedback !== null) {
      setIsLoading(false);
    }
  }, [gameState.lastAnswerFeedback]);

  const { status, scores, bankedScore, chain, currentTarget, lastAnswerFeedback, mode, currentPlayer, isRisking, difficulty } = gameState;
  const totalScore = bankedScore + scores.p1;
  const timerDuration = (difficulty && gameConfig) ? gameConfig.difficultySettings[difficulty].timerDuration : 7;

  return (
    <div className="flex flex-col gap-6">
      {/* Header Stats */}
      {mode === 'DUEL' ? (
         <div className="grid grid-cols-3 items-center text-center bg-gray-900/50 p-3 rounded-lg gap-2">
            <div className={`p-2 rounded-lg transition-all duration-300 ${currentPlayer === 1 ? 'bg-purple-500/30' : ''}`}>
                <span className="text-gray-400 text-sm">بازیکن ۱</span>
                <p className="text-2xl font-bold text-cyan-300">{scores.p1.toLocaleString()}</p>
            </div>
             <div>
                <span className="text-gray-400 text-sm">طول زنجیره</span>
                <p className="text-2xl font-bold text-gray-200">{chain.length}</p>
            </div>
            <div className={`p-2 rounded-lg transition-all duration-300 ${currentPlayer === 2 ? 'bg-pink-500/30' : ''}`}>
                <span className="text-gray-400 text-sm">بازیکن ۲</span>
                <p className="text-2xl font-bold text-pink-300">{scores.p2.toLocaleString()}</p>
            </div>
        </div>
      ) : (
        <div className="flex justify-between items-center bg-gray-900/50 p-3 rounded-lg">
            <div>
            <span className="text-gray-400 text-sm">امتیاز کل</span>
            <p className="text-2xl font-bold text-cyan-300">{totalScore.toLocaleString()}</p>
            </div>
            {isRisking && (
                <div className="px-3 py-1 bg-red-500/20 border border-red-500 rounded-full text-xs font-bold text-red-300 animate-pulse">
                    ریسک فعال! ۱.۵ برابر امتیاز
                </div>
            )}
            <div>
            <span className="text-gray-400 text-sm">طول زنجیره</span>
            <p className="text-2xl font-bold text-purple-400">{chain.length}</p>
            </div>
        </div>
      )}

      {status === GameStatus.AWAITING_BANK_DECISION && mode === 'SOLO' ? (
        <BankOrRiskPrompt onBank={onBank} onRisk={onRisk} currentChainScore={scores.p1} totalScore={totalScore}/>
      ) : (
      <>
        {/* Timer & Target */}
        <div className="text-center">
            <Timer key={currentTarget} duration={timerDuration} />
            {mode === 'DUEL' && (
            <p className="text-lg font-bold text-yellow-400 animate-fade-in mb-2">
                نوبت بازیکن {currentPlayer}
            </p>
            )}
            <p className="text-gray-400 mb-2">... را با چه چیزی نابود می‌کنی؟</p>
            <h2 className="text-5xl font-black text-white p-4 bg-gray-700 rounded-lg inline-block">
            {currentTarget}
            </h2>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit}>
            <input
            ref={inputRef}
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="پاسخ خود را بنویسید..."
            disabled={isLoading}
            className="w-full text-center text-xl p-4 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300 disabled:opacity-50"
            />
            <button
            type="submit"
            disabled={isLoading || !answer.trim()}
            className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
            {isLoading ? 'در حال بررسی...' : 'ثبت'}
            </button>
        </form>
      </>
      )}
      
      {/* Feedback Section */}
      {lastAnswerFeedback && (
          <div 
            key={Date.now()} 
            className={`p-4 rounded-lg flex flex-col gap-2 text-center animate-fade-in-up transition-shadow duration-300
              ${lastAnswerFeedback.isValid ? 'bg-green-900/50' : 'bg-red-900/50'}
              ${lastAnswerFeedback.isRare ? 'rare-answer-glow' : ''}`}>
              <div className="flex items-center justify-center gap-2">
                  {lastAnswerFeedback.isValid ? <CheckCircleIcon className="w-6 h-6 text-green-400" /> : <XCircleIcon className="w-6 h-6 text-red-400" />}
                  <h3 className="text-lg font-bold">{lastAnswerFeedback.message}</h3>
              </div>

              {lastAnswerFeedback.isValid && (
                  <>
                      <p className="text-green-200">{lastAnswerFeedback.reason}</p>
                      <div className="flex justify-center items-center gap-4 mt-2">
                        <span className="text-sm font-bold text-yellow-300 bg-yellow-800/50 px-3 py-1 rounded-full">+{lastAnswerFeedback.score.toLocaleString()} امتیاز</span>
                        {lastAnswerFeedback.isRare && (
                            <div className="flex items-center gap-1 text-sm font-bold text-cyan-300 bg-cyan-800/50 px-3 py-1 rounded-full">
                                <StarIcon className="w-4 h-4" />
                                <span>تو خاصی!</span>
                            </div>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">این پاسخ را فقط {lastAnswerFeedback.rarityPercentage.toFixed(1)}٪ بازیکنان داده‌اند.</p>
                  </>
              )}
          </div>
      )}

      <HistoryLog chain={chain} />
    </div>
  );
};

export default GameScreen;