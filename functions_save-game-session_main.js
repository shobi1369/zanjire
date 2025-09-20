const { getClient, Databases, ID, Query } = require('./shared/appwrite');
const { DATABASE_ID, COLLECTIONS } = require('./shared/config');

module.exports = async (req, res) => {
    // 1. Setup SDKs
    const client = getClient();
    const databases = new Databases(client);

    // 2. Parse payload
    const { userId, mode, finalScore, chainLength, moves } = JSON.parse(req.payload ?? '{}');

    if (!userId || finalScore === undefined) {
        return res.json({ error: "User ID and final score are required." }, 400);
    }
    
    try {
        // 3. Calculate tokens earned
        const tokensEarned = Math.floor(finalScore / 100);

        // 4. Update user's token balance if they earned any
        if (tokensEarned > 0) {
            const userProfile = await databases.getDocument(DATABASE_ID, COLLECTIONS.PROFILES, userId);
            const newTotalTokens = userProfile.tokens + tokensEarned;
            await databases.updateDocument(DATABASE_ID, COLLECTIONS.PROFILES, userId, {
                tokens: newTotalTokens
            });
        }
        
        // 5. Save the game session to history
        await databases.createDocument(
            DATABASE_ID,
            COLLECTIONS.GAME_SESSIONS,
            ID.unique(),
            {
                userId,
                mode,
                finalScore,
                chainLength,
                moves,
                createdAt: new Date().toISOString(),
            }
        );
        
        res.json({ success: true, tokensAwarded: tokensEarned });

    } catch (error) {
        console.error("Error in save-game-session function:", error);
        res.json({ success: false, error: error.message }, 500);
    }
};
