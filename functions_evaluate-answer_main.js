const { getClient, Databases } = require('./shared/appwrite');
const { DATABASE_ID, COLLECTIONS } = require('./shared/config');
const { GoogleGenAI, Type } = require("@google/genai");

// Gemini response schema
const responseSchema = {
    type: Type.OBJECT,
    properties: {
        isValid: { type: Type.BOOLEAN, description: "آیا پاسخ یک راه معتبر برای نابود کردن یا غلبه بر هدف است؟" },
        isRare: { type: Type.BOOLEAN, description: "آیا این یک پاسخ خلاقانه، هوشمندانه یا غیرمعمول است؟" },
        reason: { type: Type.STRING, description: "توضیح کوتاه (حداکثر ۱۰ کلمه) که چرا پاسخ معتبر یا نامعتبر است." },
        nextTarget: { type: Type.STRING, description: "کلمه بعدی برای زنجیره که باید جایگزین پاسخ فعلی شود. مثلا اگر هدف 'کاغذ' و پاسخ 'آتش' است، nextTarget می شود 'آتش'." },
    },
    required: ["isValid", "isRare", "reason", "nextTarget"]
};


// Score calculation constants
const BASE_SCORE = 100;
const RARE_BONUS = 250;
const CHAIN_LENGTH_MULTIPLIER = 1.2;

// Main function logic
module.exports = async (req, res) => {
    // 1. Setup SDKs
    const client = getClient();
    const databases = new Databases(client);
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // 2. Parse payload from client
    const { target, answer, chainLength, isRisking, difficulty } = JSON.parse(req.payload ?? '{}');
    if (!target || !answer) {
        return res.json({ error: "Target and answer are required." }, 400);
    }
    
    try {
        // 3. Fetch Game Configuration (for system prompt)
        const configResponse = await databases.listDocuments(DATABASE_ID, COLLECTIONS.GAME_CONFIG);
        if (configResponse.documents.length === 0) {
            throw new Error("Game config not found.");
        }
        const gameConfig = configResponse.documents[0];
        
        let systemInstruction = gameConfig.systemPrompt;
        if (difficulty === 'hard') {
            systemInstruction += '\n\n**Difficulty: HARD.** Be very strict. Only truly clever, non-obvious answers are "isRare: true".';
        } else if (difficulty === 'easy') {
            systemInstruction += '\n\n**Difficulty: EASY.** Be more lenient and forgiving with answers.';
        }

        // 4. Call Gemini API to evaluate the answer
        const geminiResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Target: ${target}, Answer: ${answer}`,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema,
                temperature: 0.3,
            },
        });
        
        const jsonStr = geminiResponse.text.trim();
        const feedback = JSON.parse(jsonStr);

        // 5. If invalid, return immediately
        if (!feedback.isValid) {
            return res.json({
                ...feedback,
                message: feedback.reason || `"${answer}" راه خوبی برای نابود کردن "${target}" نیست.`,
                score: 0,
                rarityPercentage: 100,
            });
        }
        
        // 6. Calculate Score
        const difficultyMultipliers = { easy: 1.0, medium: 1.2, hard: 1.5 };
        let score = BASE_SCORE * (difficultyMultipliers[difficulty] || 1.0);
        
        if (feedback.isRare) {
            score += RARE_BONUS;
        }
        score = Math.floor(score * Math.pow(CHAIN_LENGTH_MULTIPLIER, Math.min(chainLength, 10)));
        if (isRisking) {
            score = Math.floor(score * 1.5);
        }
        
        // Simplified rarity percentage for display
        let rarityPercentage = Math.random() * 30 + (feedback.isRare ? 5 : 20);
        if (feedback.isRare) {
            rarityPercentage = Math.random() * 10;
        }

        // 7. Send final feedback to client
        const finalFeedback = {
            ...feedback,
            score: Math.floor(score),
            rarityPercentage,
            message: feedback.reason || "پاسخ معتبر است!",
        };
        
        res.json(finalFeedback);
        
    } catch (error) {
        console.error("Error in evaluate-answer function:", error);
        res.json({
            isValid: false,
            isRare: false,
            message: "خطا در برقراری ارتباط با سرویس هوش مصنوعی.",
            reason: "API Error",
            nextTarget: "",
            score: 0,
            rarityPercentage: 0
        }, 500);
    }
};