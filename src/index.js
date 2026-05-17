const { Client, GatewayIntentBits, Partials } = require('discord.js');
const config = require('./config');
const WordFilter = require('./cogs/WordFilter');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
    partials: [Partials.Message]
});

client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.registerCommands = function() {
    this.commands = new Map();
};

client.registerCommands();

const wordFilter = new WordFilter(client);
client.on('messageCreate', async (message) => {
    await wordFilter.handle(message);
});

client.login(config.token);