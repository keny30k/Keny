module.exports = {
    name: 'kick',
    aliases: ['remove', 'expulser'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        
        if (!mentioned.length && !args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑴𝒆𝒏𝒕𝒊𝒐𝒏𝒏𝒆𝒛 𝒍𝒂 𝒑𝒆𝒓𝒔𝒐𝒏𝒏𝒆 à 𝒆𝒙𝒑𝒖𝒍𝒔𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒌𝒊𝒄𝒌 @𝒖𝒔𝒆𝒓` });
            return;
        }
        
        const target = mentioned[0] || args[0] + '@s.whatsapp.net';
        
        await sock.groupParticipantsUpdate(sender, [target], 'remove');
        await sock.sendMessage(sender, { text: `✅ ${target.split('@')[0]} 𝒂 é𝒕é 𝒆𝒙𝒑𝒖𝒍𝒔é 𝒅𝒖 𝒈𝒓𝒐𝒖𝒑𝒆` });
    }
};