const fs = require('fs-extra');
const path = require('path');

let autoReactStatus = false;
let targetChannel = '';
let reactionEmojis = ['❤️', '🔥', '✨', '💫', '⭐', '👍'];

const configPath = path.join(__dirname, '../../autoReact.json');

async function loadConfig() {
    try {
        if (await fs.pathExists(configPath)) {
            const data = await fs.readJson(configPath);
            autoReactStatus = data.autoReactStatus || false;
            targetChannel = data.targetChannel || '';
            reactionEmojis = data.reactionEmojis || ['❤️', '🔥', '✨', '💫', '⭐', '👍'];
        }
    } catch (error) {
        console.error('Error loading autoReact config:', error);
    }
}

async function saveConfig() {
    try {
        await fs.writeJson(configPath, {
            autoReactStatus,
            targetChannel,
            reactionEmojis
        });
    } catch (error) {
        console.error('Error saving autoReact config:', error);
    }
}

loadConfig();

module.exports = {
    name: 'autoreact',
    aliases: ['reactauto', 'channelreact'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, configBot) {
        if (!fromMe && senderNumber !== configBot.OWNER_NUMBER + '@s.whatsapp.net') {
            await sock.sendMessage(sender, { text: `❌ 𝑪𝒆𝒕𝒕𝒆 𝒄𝒐𝒎𝒎𝒂𝒏𝒅𝒆 𝒆𝒔𝒕 𝒓é𝒔𝒆𝒓𝒗é𝒆 𝒂𝒖 𝒑𝒓𝒐𝒑𝒓𝒊é𝒕𝒂𝒊𝒓𝒆` });
            return;
        }

        if (!args.length) {
            await sock.sendMessage(sender, { text: `📝 𝑪𝒐𝒎𝒎𝒂𝒏𝒅𝒆𝒔 𝒅𝒊𝒔𝒑𝒐𝒏𝒊𝒃𝒍𝒆𝒔:\n\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒐𝒏 <𝒍𝒊𝒆𝒏_𝒄𝒉𝒂î𝒏𝒆> - 𝑨𝒄𝒕𝒊𝒗𝒆𝒓\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒐𝒇𝒇 - 𝑫é𝒔𝒂𝒄𝒕𝒊𝒗𝒆𝒓\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒆𝒎𝒐𝒋𝒊𝒔 ❤️,🔥,✨ - 𝑪𝒉𝒂𝒏𝒈𝒆𝒓 𝒍𝒆𝒔 é𝒎𝒐𝒋𝒊𝒔\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒔𝒕𝒂𝒕𝒖𝒔 - 𝑽𝒐𝒊𝒓 𝒍'é𝒕𝒂𝒕` });
            return;
        }

        const subCommand = args[0].toLowerCase();

        if (subCommand === 'on') {
            const channelLink = args[1];
            if (!channelLink) {
                await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒍𝒆 𝒍𝒊𝒆𝒏 𝒅𝒆 𝒗𝒐𝒕𝒓𝒆 𝒄𝒉𝒂î𝒏𝒆\n\n𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒐𝒏 https://𝒘𝒉𝒂𝒕𝒔𝒂𝒑𝒑.𝒄𝒐𝒎/𝒄𝒉𝒂𝒏𝒏𝒆𝒍/𝒙𝒙𝒙` });
                return;
            }

            let channelId = '';
            if (channelLink.includes('whatsapp.com')) {
                channelId = channelLink;
            } else {
                channelId = channelLink;
            }

            autoReactStatus = true;
            targetChannel = channelId;
            await saveConfig();

            await sock.sendMessage(sender, { text: `✅ 𝑨𝒖𝒕𝒐-𝒓é𝒂𝒄𝒕𝒊𝒐𝒏 𝒂𝒄𝒕𝒊𝒗é𝒆\n\n📢 𝑪𝒉𝒂î𝒏𝒆: ${channelLink}\n😊 𝑬𝒎𝒐𝒋𝒊𝒔: ${reactionEmojis.join(', ')}` });
        }
        else if (subCommand === 'off') {
            autoReactStatus = false;
            await saveConfig();
            await sock.sendMessage(sender, { text: `❌ 𝑨𝒖𝒕𝒐-𝒓é𝒂𝒄𝒕𝒊𝒐𝒏 𝒅é𝒔𝒂𝒄𝒕𝒊𝒗é𝒆` });
        }
        else if (subCommand === 'emojis') {
            const newEmojis = args.slice(1).join(' ').split(',');
            if (newEmojis.length === 0) {
                await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒅𝒆𝒔 é𝒎𝒐𝒋𝒊𝒔\n\n𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒆𝒎𝒐𝒋𝒊𝒔 ❤️,🔥,✨,💫` });
                return;
            }
            reactionEmojis = newEmojis.map(e => e.trim());
            await saveConfig();
            await sock.sendMessage(sender, { text: `✅ 𝑬𝒎𝒐𝒋𝒊𝒔 𝒎𝒊𝒔 à 𝒋𝒐𝒖𝒓\n\n😊 ${reactionEmojis.join(', ')}` });
        }
        else if (subCommand === 'status') {
            await sock.sendMessage(sender, { text: `📊 𝑬𝒕𝒂𝒕 𝒅𝒆 𝒍'𝒂𝒖𝒕𝒐-𝒓é𝒂𝒄𝒕𝒊𝒐𝒏\n\n🔘 𝑺𝒕𝒂𝒕𝒖𝒔: ${autoReactStatus ? '🟢 𝑨𝒄𝒕𝒊𝒇' : '🔴 𝑰𝒏𝒂𝒄𝒕𝒊𝒇'}\n📢 𝑪𝒉𝒂î𝒏𝒆: ${targetChannel || '𝑨𝒖𝒄𝒖𝒏𝒆'}\n😊 𝑬𝒎𝒐𝒋𝒊𝒔: ${reactionEmojis.join(', ')}` });
        }
        else {
            await sock.sendMessage(sender, { text: `❌ 𝑪𝒐𝒎𝒎𝒂𝒏𝒅𝒆 𝒊𝒏𝒄𝒐𝒏𝒏𝒖𝒆\n\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒐𝒏 <𝒍𝒊𝒆𝒏>\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒐𝒇𝒇\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒆𝒎𝒐𝒋𝒊𝒔 ❤️,🔥\n.𝒂𝒖𝒕𝒐𝒓𝒆𝒂𝒄𝒕 𝒔𝒕𝒂𝒕𝒖𝒔` });
        }
    },
    getStatus: () => ({ autoReactStatus, targetChannel, reactionEmojis }),
    getReactionEmoji: () => reactionEmojis[Math.floor(Math.random() * reactionEmojis.length)]
};