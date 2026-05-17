module.exports = {
    name: 'promote',
    aliases: ['promouvoir', 'admin'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        
        if (!mentioned.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑴𝒆𝒏𝒕𝒊𝒐𝒏𝒏𝒆𝒛 𝒍𝒂 𝒑𝒆𝒓𝒔𝒐𝒏𝒏𝒆 à 𝒑𝒓𝒐𝒎𝒐𝒖𝒗𝒐𝒊𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒑𝒓𝒐𝒎𝒐𝒕𝒆 @𝒖𝒔𝒆𝒓` });
            return;
        }
        
        const target = mentioned[0];
        
        await sock.groupParticipantsUpdate(sender, [target], 'promote');
        await sock.sendMessage(sender, { text: `✅ ${target.split('@')[0]} 𝒂 é𝒕é 𝒑𝒓𝒐𝒎𝒖 𝒂𝒅𝒎𝒊𝒏` });
    }
};