const fs = require('fs-extra');
const path = require('path');
const config = require('../config');
const { updatePresence, sendMessageWithReaction, formatTime } = require('./functions');
const { initDatabase, MutedGroup, CustomPrefix, BlockedUser, Stats, PremiumUser } = require('./database');

let commands = new Map();
let dbInitialized = false;

async function init() {
    await initDatabase();
    dbInitialized = true;
    console.log('✅ Base de données prête');
}
init();

async function loadCommands() {
    const commandsPath = path.join(__dirname, '../commands');
    const categories = ['user', 'admin', 'owner'];
    
    for (const category of categories) {
        const categoryPath = path.join(commandsPath, category);
        if (await fs.pathExists(categoryPath)) {
            const files = await fs.readdir(categoryPath);
            for (const file of files) {
                if (file.endsWith('.js')) {
                    const command = require(path.join(categoryPath, file));
                    commands.set(command.name, { ...command, category });
                    if (command.aliases) {
                        for (const alias of command.aliases) {
                            commands.set(alias, { ...command, category, isAlias: true });
                        }
                    }
                }
            }
        }
    }
    console.log(`📦 ${commands.size} commandes chargées`);
    return commands;
}

async function getGroupPrefix(groupId) {
    const prefixEntry = await CustomPrefix.findOne({ where: { groupId } });
    return prefixEntry ? prefixEntry.prefix : config.PREFIX;
}

async function isUserBlocked(userId) {
    const blocked = await BlockedUser.findOne({ where: { jid: userId } });
    return !!blocked;
}

async function isGroupMuted(groupId) {
    const muted = await MutedGroup.findOne({ where: { groupId } });
    return !!muted;
}

async function isPremium(userId) {
    const premium = await PremiumUser.findOne({ where: { jid: userId } });
    if (!premium) return false;
    if (premium.expiresAt && new Date() > premium.expiresAt) {
        await premium.destroy();
        return false;
    }
    return true;
}

async function updateStats(commandName, userId) {
    const [stats] = await Stats.findOrCreate({
        where: { command: commandName, userId },
        defaults: { command: commandName, userId, count: 1, lastUsed: new Date() }
    });
    if (!stats.isNewRecord) {
        stats.count += 1;
        stats.lastUsed = new Date();
        await stats.save();
    }
}

async function handleCommand(sock, msg, config) {
    try {
        if (!dbInitialized) {
            await new Promise(resolve => setTimeout(resolve, 2000));
        }

        const messageContent = msg.message?.conversation ||
                              msg.message?.extendedTextMessage?.text ||
                              msg.message?.imageMessage?.caption ||
                              msg.message?.videoMessage?.caption ||
                              msg.message?.documentMessage?.caption ||
                              '';
        
        if (!messageContent) return;
        
        const sender = msg.key.remoteJid;
        const isGroup = sender.endsWith('@g.us');
        const senderNumber = msg.key.participant || sender;
        const fromMe = msg.key.fromMe;
        
        const ownerNumber = config.OWNER_NUMBER + '@s.whatsapp.net';
        const isOwner = sender === ownerNumber || fromMe;
        
        if (await isUserBlocked(senderNumber) && !isOwner) {
            return;
        }
        
        if (isGroup && await isGroupMuted(sender) && !isOwner) {
            return;
        }
        
        let prefix = config.PREFIX;
        if (isGroup) {
            prefix = await getGroupPrefix(sender);
        }
        
        if (!messageContent.startsWith(prefix)) return;
        
        const args = messageContent.slice(prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();
        
        const command = commands.get(commandName);
        if (!command) return;
        
        if (!fromMe && config.READ_CMD === 'true') {
            await sock.readMessages([msg.key]);
        }
        
        if (config.AUTO_TYPING === 'true' && !isOwner) {
            await sock.sendPresenceUpdate('composing', sender);
            setTimeout(async () => {
                await sock.sendPresenceUpdate('paused', sender);
            }, 1000);
        }
        
        if (command.category === 'owner' && !isOwner) {
            await sendMessageWithReaction(sock, sender, '❌ Cette commande est réservée au propriétaire', '❌');
            return;
        }
        
        if (command.category === 'admin' && !isGroup) {
            await sendMessageWithReaction(sock, sender, '❌ Cette commande est uniquement disponible en groupe', '❌');
            return;
        }
        
        if (command.category === 'admin' && isGroup) {
            const groupMetadata = await sock.groupMetadata(sender);
            const isAdmin = groupMetadata.participants.some(p => p.id === senderNumber && p.admin);
            if (!isAdmin && !isOwner) {
                await sendMessageWithReaction(sock, sender, '❌ Cette commande est réservée aux admins du groupe', '❌');
                return;
            }
        }
        
        if (command.category === 'user' && command.premium && !await isPremium(senderNumber) && !isOwner) {
            await sendMessageWithReaction(sock, sender, '❌ Cette commande est réservée aux utilisateurs premium', '💎');
            return;
        }
        
        if (config.MODE === 'private' && !isOwner && !fromMe && isGroup) {
            await sendMessageWithReaction(sock, sender, '❌ Le bot est actuellement en mode privé', '❌');
            return;
        }
        
        await updateStats(command.name, senderNumber);
        
        await command.execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config);
        
    } catch (error) {
        console.error('Handler Error:', error);
        const sender = msg?.key?.remoteJid;
        if (sender) {
            await sendMessageWithReaction(sock, sender, '⚠️ Une erreur est survenue', '⚠️');
        }
    }
}

module.exports = { 
    handleCommand, 
    loadCommands, 
    commands,
    getGroupPrefix,
    isUserBlocked,
    isGroupMuted,
    isPremium,
    updateStats
};