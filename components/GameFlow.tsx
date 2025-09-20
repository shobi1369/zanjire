import React from 'react';
import { GameStatus, GameConfig, UserProfile } from '../types';
import useGameLogic from '../hooks/useGameLogic';
import StartScreen from './StartScreen';
import GameScreen from './GameScreen';
import GameOverScreen from './GameOverScreen';
import { useAuth } from '../context/AuthContext';

interface GameFlowProps {
    gameConfig: GameConfig | null;
    isGuestDemo?: boolean;
    onGuestGameEnd?: () => void;
}

const GameFlow: React.FC<GameFlowProps> = ({ gameConfig, isGuestDemo = false, onGuestGameEnd }) => {
    const { user, userProfile, isGuest } = useAuth();
    const { gameState, startGame, handleAnswerSubmit, handleBank, handleRisk } = useGameLogic(user, userProfile, isGuest || isGuestDemo, gameConfig);

    if (!gameConfig) {
        return <div className="text-center p-8">در حال بارگذاری تنظیمات بازی...</div>;
    }

    // Special view for guests who want to play
    if (isGuest && !isGuestDemo) {
        return (
            <div className="text-center p-8 animate-fade-in-up">
                <h2 className="text-2xl font-bold text-cyan-300 mb-4">به بازی خوش آمدید!</h2>
                <p className="text-gray-400 mb-6">برای بازی کردن، ذخیره امتیازات و شرکت در دوئل‌ها، لطفا ثبت‌نام کنید یا وارد شوید.</p>
                 {/* This button will trigger the logout function, which in turn shows the AuthLayout */}
                <button onClick={() => { useAuth().logout() }} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg">
                    ثبت‌نام / ورود
                </button>
            </div>
        )
    }

    switch (gameState.status) {
        case GameStatus.NOT_STARTED:
            return <StartScreen onStart={startGame} gameConfig={gameConfig} userProfile={userProfile} isGuest={isGuest}/>;
        case GameStatus.PLAYING:
        case GameStatus.AWAITING_BANK_DECISION:
            return <GameScreen gameState={gameState} gameConfig={gameConfig} onSubmit={handleAnswerSubmit} onBank={handleBank} onRisk={handleRisk} />;
        case GameStatus.GAME_OVER:
            return <GameOverScreen 
                        gameState={gameState} 
                        userProfile={userProfile}
                        onRestart={() => startGame(gameState.mode, gameState.difficulty ?? 'medium')} 
                        isGuestDemo={isGuestDemo}
                        onGuestGameEnd={onGuestGameEnd}
                    />;
        default:
            return <div>وضعیت نامشخص</div>;
    }
};

export default GameFlow;