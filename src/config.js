require('dotenv').config();

const parseList = (value) => {
    if (!value) return [];
    return value.split(',').map(v => v.trim().toLowerCase()).filter(v => v);
};

const config = {
    token: process.env.TOKEN,
    channelIds: parseList(process.env.CHANNEL_IDS),
    timeoutSeconds: parseInt(process.env.TIMEOUT_SECONDS) || 60,
    allowedWords: parseList(process.env.ALLOWED_WORDS)
};

module.exports = config;