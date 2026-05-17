const { PremiumUser } = require('../../lib/database');
const moment = require('moment');

module.exports = {
    name: 'addprem',
    aliases: ['addpremium', 'setpremium'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        
        if (!mentioned.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑴𝒆𝒏𝒕𝒊𝒐𝒏𝒏𝒆𝒛 𝒍𝒂 𝒑𝒆𝒓𝒔𝒐𝒏𝒏𝒆 à 𝒂𝒋𝒐𝒖𝒕𝒆𝒓 𝒆𝒏 𝒑𝒓𝒆𝒎𝒊𝒖𝒎\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒂𝒅𝒅𝒑𝒓𝒆𝒎 @𝒖𝒔𝒆𝒓` });
            return;
        }
        
        const target = mentioned[0];
        const days = parseInt(args[1]) || 30;
        const expiresAt = moment().add(days, 'days').toDate();
        
        await PremiumUser.upsert({
            jid: target,
            expiresAt: expiresAt
        });
        
        await sock.sendMessage(sender, { text: `✅ ${target.split('@')[0]} 𝒂 é𝒕é 𝒂𝒋𝒐𝒖𝒕é à 𝒍𝒂 𝒍𝒊𝒔𝒕𝒆 𝒑𝒓𝒆𝒎𝒊𝒖𝒎 𝒑𝒐𝒖𝒓 ${days} 𝒋𝒐𝒖𝒓𝒔` });
    }
};