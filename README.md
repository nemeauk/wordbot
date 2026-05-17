# WordBot
This bot is a fun bot, designed to punish members of a server in a "fun" way

## Setup
Copy .env.example to a new file. On a VPS, ```cp .env.example .env```
 
Edit the variables like TOKEN to your Discord bot token, CHANNEL_IDS to the IDs you want the allowlist to take effect on and ALLOWED_WORDS for the list of words not to punish for.

TIMEOUT_SECONDS is how long to timeout the user for, 60 = 60 seconds/1 minute.

## Hosting
To host this bot, you can use Nemea - https://nemea.uk 

## Use
To host it, install the discord.js NPM package. This bot is created in Javascript. Recommended egg/spell: Bun/Node.js
