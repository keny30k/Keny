const { BlockedUser } = require('../../lib/database');

module.exports = {
    name: 'block',
    aliases: ['bloquer', 'blacklist'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        
        if (!mentioned.length && !args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑴𝒆𝒏𝒕𝒊𝒐𝒏𝒏𝒆𝒛 𝒍𝒂 𝒑𝒆𝒓𝒔𝒐𝒏𝒏𝒆 à 𝒃𝒍𝒐𝒒𝒖𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒃𝒍𝒐𝒄𝒌 @𝒖𝒔𝒆𝒓` });
            return;
        }
        
        const target = mentioned[0] || args[0] + '@s.whatsapp.net';
        const reason = args.slice(1).join(' ') || 'Aucune raison';
        
        await BlockedUser.upsert({
            jid: target,
            reason: reason
        });
        
        await sock.updateBlockStatus(target, 'block');
        await sock.sendMessage(sender, { text: `✅ ${target.split('@')[0]} 𝒂 é𝒕é 𝒃𝒍𝒐𝒒𝒖é\n📝 𝑹𝒂𝒊𝒔𝒐𝒏: ${reason}` });
    }
};