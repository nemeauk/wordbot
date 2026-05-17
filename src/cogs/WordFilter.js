const { EmbedBuilder } = require('discord.js');
const config = require('../config');
const embedConfig = require('../embed');

class WordFilter {
    constructor(client) {
        this.client = client;
    }

    async handle(message) {
        // if message author is a bot then it doesnt give a shit what they say
        if (message.author.bot) return;
        if (!config.channelIds.includes(message.channel.id)) return;
        if (config.allowedWords.length === 0) return;

        const messageContent = message.content.trim().toLowerCase();
        const isAllowed = config.allowedWords.some(word => messageContent === word);

        if (isAllowed) return;

        try {
            await message.delete();

            const member = message.member;
            if (member && member.moderatable) {
                const timeoutDuration = config.timeoutSeconds * 1000;
                await member.timeout(timeoutDuration, 'Sent invalid message in channel');
            }

            const embedData = embedConfig.buildEmbed();
            const embed = new EmbedBuilder()
                .setTitle(embedData.title)
                .setDescription(embedData.description)
                .setColor(embedData.color);

            await message.channel.send({ embeds: [embed] });
        } catch (error) {
            console.error('Error handling message:', error);
        }
    }
}

module.exports = WordFilter;