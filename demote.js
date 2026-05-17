module.exports = {
    name: 'demote',
    aliases: ['rétrograder', 'unadmin'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        
        if (!mentioned.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑴𝒆𝒏𝒕𝒊𝒐𝒏𝒏𝒆𝒛 𝒍𝒂 𝒑𝒆𝒓𝒔𝒐𝒏𝒏𝒆 à 𝒓é𝒕𝒓𝒐𝒈𝒓𝒂𝒅𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒅𝒆𝒎𝒐𝒕𝒆 @𝒖𝒔𝒆𝒓` });
            return;
        }
        
        const target = mentioned[0];
        
        await sock.groupParticipantsUpdate(sender, [target], 'demote');
        await sock.sendMessage(sender, { text: `✅ ${target.split('@')[0]} 𝒂 é𝒕é 𝒓é𝒕𝒓𝒐𝒈𝒓𝒂𝒅é` });
    }
};