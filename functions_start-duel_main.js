const { getClient, Databases } = require('./shared/appwrite');
const { DATABASE_ID, COLLECTIONS } = require('./shared/config');

module.exports = async (req, res) => {
    // 1. Setup SDKs
    const client = getClient();
    const databases = new Databases(client);

    // 2. Parse payload
    const { userId } = JSON.parse(req.payload ?? '{}');
    if (!userId) {
        return res.json({ success: false, error: "User ID is required." }, 400);
    }
    
    try {
        // 3. Fetch Game Config for duel cost
        const configResponse = await databases.listDocuments(DATABASE_ID, COLLECTIONS.GAME_CONFIG);
        if (configResponse.documents.length === 0) {
            throw new Error("Game config not found.");
        }
        const gameConfig = configResponse.documents[0];
        const duelCost = gameConfig.duelTokenCost;
        
        // 4. Fetch User Profile
        const userProfile = await databases.getDocument(DATABASE_ID, COLLECTIONS.PROFILES, userId);

        // 5. Check if user has enough tokens
        if (userProfile.tokens < duelCost) {
            return res.json({ success: false, error: "Not enough tokens." });
        }
        
        // 6. Deduct tokens and update profile
        const newTotalTokens = userProfile.tokens - duelCost;
        await databases.updateDocument(DATABASE_ID, COLLECTIONS.PROFILES, userId, {
            tokens: newTotalTokens
        });
        
        res.json({ success: true, newTotalTokens });

    } catch (error) {
        console.error("Error in start-duel function:", error);
        res.json({ success: false, error: error.message }, 500);
    }
};
