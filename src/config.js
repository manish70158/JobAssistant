// Configuration for AI features
// DO NOT commit this file with your actual API key!

const CONFIG = {
    // Get your Claude API key from: https://console.anthropic.com/
    CLAUDE_API_KEY: '', // Add your Claude API key here
    CLAUDE_MODEL: 'claude-sonnet-4-6', // Best balance of speed and quality
    CLAUDE_API_URL: 'https://api.anthropic.com/v1/messages'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
