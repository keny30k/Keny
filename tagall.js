module.exports = {
    name: 'tagall',
    aliases: ['everyone', 'all', 'mentionall'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!isGroup) {
            await sock.sendMessage(sender, { text: `❌ 𝑪𝒆𝒕𝒕𝒆 𝒄𝒐𝒎𝒎𝒂𝒏𝒅𝒆 𝒆𝒔𝒕 𝒖𝒏𝒊𝒒𝒖𝒆𝒎𝒆𝒏𝒕 𝒅𝒊𝒔𝒑𝒐𝒏𝒊𝒃𝒍𝒆 𝒆𝒏 𝒈𝒓𝒐𝒖𝒑𝒆` });
            return;
        }

        const message = args.length ? args.join(' ') : '📢 𝑴𝒆𝒔𝒔𝒂𝒈𝒆 𝒅𝒖 𝒑𝒓𝒐𝒑𝒓𝒊é𝒕𝒂𝒊𝒓𝒆';
        
        await sock.sendMessage(sender, { text: `🔄 𝑹é𝒄𝒖𝒑é𝒓𝒂𝒕𝒊𝒐𝒏 𝒅𝒆𝒔 𝒎𝒆𝒎𝒃𝒓𝒆𝒔...` });
        
        const groupMetadata = await sock.groupMetadata(sender);
        const participants = groupMetadata.participants;
        
        let mentionText = `╔══════════════════════════════╗\n║         𝑻𝑨𝑮 𝑨𝑳𝑳         \n╚══════════════════════════════╝\n\n▸ ${message}\n\n`;
        
        const mentions = [];
        
        for (const participant of participants) {
            mentions.push(participant.id);
            mentionText += `➥ @${participant.id.split('@')[0]}\n`;
        }
        
        mentionText += `\n╔══════════════════════════════╗\n║     👤 ${config.BOT_NAME}     \n╚══════════════════════════════╝`;
        
        await sock.sendMessage(sender, {
            text: mentionText,
            mentions: mentions
        });
    }
};