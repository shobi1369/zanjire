import { functions } from './appwrite';
import { AnswerFeedback, GameSession, Difficulty } from '../types';

// These IDs must match the function IDs in your Appwrite project
const EVALUATE_ANSWER_FUNCTION_ID = 'evaluate-answer';
const SAVE_SESSION_FUNCTION_ID = 'save-game-session';
const START_DUEL_FUNCTION_ID = 'start-duel';

export const evaluateAnswerOnServer = async (target: string, answer: string, chainLength: number, isRisking: boolean, difficulty: Difficulty | null): Promise<AnswerFeedback> => {
    try {
        const result = await functions.createExecution(
            EVALUATE_ANSWER_FUNCTION_ID,
            JSON.stringify({ target, answer, chainLength, isRisking, difficulty }),
            false // isAsync = false, we wait for the response
        );

        if (result.status === 'completed') {
            return JSON.parse(result.responseBody);
        } else {
            console.error('Function execution failed:', result.responseBody);
            throw new Error(result.responseBody || 'Function execution failed');
        }
    } catch (error) {
        console.error('Error executing evaluateAnswer function:', error);
        // Return a default error feedback to show in the UI
        return {
            isValid: false,
            isRare: false,
            reason: 'خطا در ارتباط با سرور بازی.',
            message: 'خطا در ارتباط با سرور بازی.',
            nextTarget: '',
            score: 0,
            rarityPercentage: 0
        };
    }
};

export const saveGameSessionOnServer = async (sessionData: Omit<GameSession, '$id' | 'createdAt'>): Promise<void> => {
    try {
        // This can be async as we don't need to wait for the result on the client
        await functions.createExecution(
            SAVE_SESSION_FUNCTION_ID,
            JSON.stringify(sessionData),
            true 
        );
    } catch (error) {
        console.error('Error executing saveGameSession function:', error);
    }
};


export const startDuelOnServer = async (userId: string): Promise<{success: boolean, error?: string}> => {
     try {
        const result = await functions.createExecution(
            START_DUEL_FUNCTION_ID,
            JSON.stringify({ userId }),
            false
        );

        if (result.status === 'completed') {
            const response = JSON.parse(result.responseBody);
            return response;
        } else {
            console.error('Start duel function failed:', result.responseBody);
            return { success: false, error: 'Server error' };
        }
    } catch (error) {
        console.error('Error executing startDuel function:', error);
        return { success: false, error: 'Could not connect to server.' };
    }
}