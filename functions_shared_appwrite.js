const { Client, Databases, Users, ID, Query } = require('node-appwrite');

function getClient() {
    const client = new Client();
    client
        .setEndpoint(process.env.APPWRITE_FUNCTION_ENDPOINT || 'https://cloud.appwrite.io/v1')
        .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
        .setKey(process.env.APPWRITE_API_KEY);
    return client;
}

module.exports = {
    getClient,
    Databases,
    Users,
    ID,
    Query
};
