require('dotenv').config();
const config = require('./config');

function buildEmbed() {
    const channels = config.channelIds.map(id => `<#${id}>`).join(', ');
    const words = config.allowedWords.join(', ');

    return {
        title: 'Invalid Message',
        description: `Allowed words in this channel: **${words}**\nChannels: ${channels}`,
        color: parseInt(process.env.EMBED_COLOR, 16) || 0xFF0000
    };
}

module.exports = { buildEmbed };