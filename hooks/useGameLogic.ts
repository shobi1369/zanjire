import { useState, useCallback, useReducer, useEffect } from 'react';
import { GameState, GameStatus, Move, AnswerFeedback, GameMode, GameConfig, UserProfile, Difficulty } from '../types';
import { CHAIN_LENGTH_FOR_BANK_DECISION } from '../constants';
import { evaluateAnswerOnServer, saveGameSessionOnServer, startDuelOnServer } from '../services/functionService';
import { Models } from 'appwrite';

type GameAction =
  | { type: 'START_GAME'; payload: { mode: GameMode; startingWord: string; difficulty: Difficulty } }
  | { type: 'SUBMIT_VALID_ANSWER'; payload: { feedback: AnswerFeedback; move: Move } }
  | { type: 'SUBMIT_INVALID_ANSWER'; payload: { feedback: AnswerFeedback } }
  | { type: 'BANK_SCORE' }
  | { type: 'RISK_SCORE' }
  | { type: 'END_GAME' };

const initialState: GameState = {
    status: GameStatus.NOT_STARTED,
    mode: 'SOLO',
    scores: { p1: 0, p2: 0 },
    bankedScore: 0,
    chain: [],
    currentTarget: '',
    lastAnswerFeedback: null,
    gameOverReason: '',
    currentPlayer: 1,
    isRisking: false,
    difficulty: null,
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
    switch(action.type) {
        case 'START_GAME':
            const { mode, startingWord, difficulty } = action.payload;
            return {
                ...initialState,
                status: GameStatus.PLAYING,
                mode,
                currentTarget: startingWord,
                difficulty,
            };
        case 'SUBMIT_VALID_ANSWER':
            const { feedback, move } = action.payload;
            const newChain = [...state.chain, move];
            const currentChainScore = state.scores.p1 + feedback.score;

            if (state.mode === 'SOLO' && newChain.length % CHAIN_LENGTH_FOR_BANK_DECISION === 0) {
                return {
                    ...state,
                    status: GameStatus.AWAITING_BANK_DECISION,
                    chain: newChain,
                    lastAnswerFeedback: feedback,
                    scores: { ...state.scores, p1: currentChainScore },
                    currentTarget: feedback.nextTarget,
                };
            }
            return {
                ...state,
                chain: newChain,
                lastAnswerFeedback: feedback,
                scores: { ...state.scores, p1: currentChainScore },
                currentTarget: feedback.nextTarget,
                isRisking: state.isRisking && newChain.length >= (CHAIN_LENGTH_FOR_BANK_DECISION * 2 - 1) ? false : state.isRisking,
            };
        case 'SUBMIT_INVALID_ANSWER':
            return {
                ...state,
                // FIX: Corrected typo from `GameStatus.GAME_over` to `GameStatus.GAME_OVER`.
                status: GameStatus.GAME_OVER,
                lastAnswerFeedback: action.payload.feedback,
                gameOverReason: action.payload.feedback.message,
            };
        case 'BANK_SCORE':
            return {
                ...state,
                status: GameStatus.PLAYING,
                bankedScore: state.bankedScore + state.scores.p1,
                scores: { p1: 0, p2: 0 },
                isRisking: false,
            };
        case 'RISK_SCORE':
             return {
                ...state,
                status: GameStatus.PLAYING,
                isRisking: true,
            };
        case 'END_GAME':
            return {
                ...state,
                status: GameStatus.GAME_OVER,
            };
        default:
            return state;
    }
}

const useGameLogic = (
    user: Models.User<Models.Preferences> | null,
    userProfile: UserProfile | null,
    isGuest: boolean,
    gameConfig: GameConfig | null
) => {
    const [gameState, dispatch] = useReducer(gameReducer, initialState);
    
    const startGame = useCallback(async (mode: GameMode, difficulty: Difficulty = 'medium', startingWord?: string) => {
        if (!gameConfig) return;

        if (mode === 'DUEL' && user && !isGuest) {
            const result = await startDuelOnServer(user.$id);
            if (!result.success) {
                // TODO: Show an error message to the user
                console.error("Could not start duel:", result.error);
                return;
            }
        }
        
        const words = gameConfig.startingWords[difficulty] || gameConfig.startingWords.medium;
        const word = startingWord || words[Math.floor(Math.random() * words.length)];
        dispatch({ type: 'START_GAME', payload: { mode, startingWord: word, difficulty }});
    }, [isGuest, user, gameConfig]);

    const handleAnswerSubmit = async (answer: string) => {
        if (gameState.status !== GameStatus.PLAYING) return;

        const feedback = await evaluateAnswerOnServer(gameState.currentTarget, answer, gameState.chain.length, gameState.isRisking, gameState.difficulty);

        if (feedback.isValid) {
            const newMove: Move = {
                target: gameState.currentTarget,
                answer,
                score: feedback.score,
            };
            dispatch({ type: 'SUBMIT_VALID_ANSWER', payload: { feedback, move: newMove }});
        } else {
             dispatch({ type: 'SUBMIT_INVALID_ANSWER', payload: { feedback }});
        }
    };
    
    // Save session on game over using a secure server function
    useEffect(() => {
        if (gameState.status === GameStatus.GAME_OVER && user && !isGuest) {
            const finalScore = gameState.bankedScore + gameState.scores.p1;
            // Save even if score is 0, to record the game
            if (gameState.chain.length > 0) {
                 saveGameSessionOnServer({
                    userId: user.$id,
                    mode: gameState.mode,
                    finalScore,
                    chainLength: gameState.chain.length,
                    moves: JSON.stringify(gameState.chain),
                });
            }
        }
    }, [gameState.status, user, isGuest, gameState.bankedScore, gameState.scores.p1, gameState.mode, gameState.chain]);


    const handleBank = () => {
        if (gameState.status !== GameStatus.AWAITING_BANK_DECISION) return;
        dispatch({ type: 'BANK_SCORE' });
    };

    const handleRisk = () => {
        if (gameState.status !== GameStatus.AWAITING_BANK_DECISION) return;
        dispatch({ type: 'RISK_SCORE' });
    };
    
    return { gameState, startGame, handleAnswerSubmit, handleBank, handleRisk };
};

export default useGameLogic;