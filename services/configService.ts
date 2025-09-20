// FIX: Implemented the configService to fetch, update, and create default game configurations from Appwrite, resolving "Cannot find name" errors.
import { databases, APPWRITE_CONFIG } from './appwrite';
import { GameConfig } from '../types';
import { ID, Query }from 'appwrite';

const { databaseId, collections } = APPWRITE_CONFIG;
const DEFAULT_SYSTEM_PROMPT = `You are a judge in a word association game called "Chainbreaker". The user provides a "target" word and an "answer" word. Your job is to determine if the answer is a valid way to destroy, defeat, overcome, or counter the target.
- Be creative but logical. "Fire" defeats "Paper", "Water" defeats "Fire". "Knowledge" defeats "Ignorance".
- Your response MUST be a JSON object with this exact structure: {"isValid": boolean, "isRare": boolean, "reason": string (max 10 words), "nextTarget": string}.
- "isValid": true if the answer defeats the target.
- "isRare": true if the answer is exceptionally clever, creative, or uncommon. Be strict about this; most answers are not rare.
- "reason": A very short explanation for your decision.
- "nextTarget": If isValid, this is the word that becomes the next target. It MUST be the 'answer' word. If !isValid, it can be an empty string.
Example 1: Target: "Lock", Answer: "Key". Response: {"isValid": true, "isRare": false, "reason": "A key opens a lock.", "nextTarget": "Key"}
Example 2: Target: "Dragon", Answer: "Knight". Response: {"isValid": true, "isRare": false, "reason": "A knight can slay a dragon.", "nextTarget": "Knight"}
Example 3: Target: "Sadness", Answer: "Music". Response: {"isValid": true, "isRare": true, "reason": "Music can soothe sadness.", "nextTarget": "Music"}
Example 4: Target: "Planet", Answer: "Spoon". Response: {"isValid": false, "isRare": false, "reason": "A spoon cannot destroy a planet.", "nextTarget": ""}
Do NOT add any text or formatting before or after the JSON object.`;


export const DEFAULT_CONFIG: Omit<GameConfig, '$id'> = {
    startingWords: {
        easy: ['آب', 'آتش', 'خاک', 'سنگ', 'درخت', 'چوب', 'شیشه', 'کاغذ'],
        medium: ['ماشین', 'کتاب', 'پول', 'قانون', 'دیوار', 'قفل', 'سرباز', 'شب'],
        hard: ['عشق', 'زمان', 'مرگ', 'زندگی', 'غرور', 'ترس', 'امید', 'دانش']
    },
    difficultySettings: {
        easy: { timerDuration: 10 },
        medium: { timerDuration: 7 },
        hard: { timerDuration: 5 }
    },
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    duelTokenCost: 10,
    dailyChallenge: { target: '', description: '' },
};


// Fetches the single game configuration document.
export const getGameConfig = async (): Promise<GameConfig | null> => {
    try {
        const response = await databases.listDocuments(
            databaseId,
            collections.gameConfig,
            [Query.limit(1)]
        );

        if (response.documents.length > 0) {
            return response.documents[0] as unknown as GameConfig;
        } else {
            console.warn("Game config not found, creating a default one.");
            const newConfigDoc = await databases.createDocument(
                databaseId,
                collections.gameConfig,
                ID.unique(),
                DEFAULT_CONFIG
            );
             return newConfigDoc as unknown as GameConfig;
        }
    } catch (error) {
        console.error("Failed to fetch game config:", error);
        return null;
    }
};

// Updates the game configuration.
export const updateGameConfig = async (data: Partial<Omit<GameConfig, '$id'>>): Promise<GameConfig | null> => {
    try {
        const currentConfig = await getGameConfig();
        if (!currentConfig) throw new Error("Could not retrieve current config to update.");

        const response = await databases.updateDocument(
            databaseId,
            collections.gameConfig,
            currentConfig.$id,
            data
        );
        return response as unknown as GameConfig;
    } catch (error) {
        console.error("Failed to update game config:", error);
        return null;
    }
};


export const resetSystemPrompt = async (): Promise<GameConfig | null> => {
    return updateGameConfig({ systemPrompt: DEFAULT_SYSTEM_PROMPT });
};