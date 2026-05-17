module.exports = {
    name: 'vv',
    aliases: ['viewonce', 'vo'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const quotedMsg = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        
        if (!quotedMsg) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒓é𝒑𝒐𝒏𝒅𝒓𝒆 à 𝒖𝒏 𝒎𝒆𝒔𝒔𝒂𝒈𝒆 é𝒑𝒉é𝒎è𝒓𝒆 𝒂𝒗𝒆𝒄 .𝒗𝒗` });
            return;
        }
        
        let mediaMessage = null;
        let type = '';
        
        if (quotedMsg.imageMessage && quotedMsg.imageMessage.viewOnce) {
            mediaMessage = quotedMsg.imageMessage;
            type = 'image';
        } else if (quotedMsg.videoMessage && quotedMsg.videoMessage.viewOnce) {
            mediaMessage = quotedMsg.videoMessage;
            type = 'video';
        }
        
        if (!mediaMessage) {
            await sock.sendMessage(sender, { text: `❌ 𝑳𝒆 𝒎𝒆𝒔𝒔𝒂𝒈𝒆 𝒓é𝒑𝒐𝒏𝒅𝒖 𝒏'𝒆𝒔𝒕 𝒑𝒂𝒔 𝒖𝒏 𝒎𝒆𝒔𝒔𝒂𝒈𝒆 é𝒑𝒉é𝒎è𝒓𝒆` });
            return;
        }
        
        const buffer = await sock.downloadMediaMessage(
            { message: { [type + 'Message']: mediaMessage } },
            'buffer'
        );
        
        if (type === 'image') {
            await sock.sendMessage(sender, { image: buffer, caption: `👤 𝑴𝒆𝒔𝒔𝒂𝒈𝒆 é𝒑𝒉é𝒎è𝒓𝒆 𝒗𝒊𝒔𝒖𝒂𝒍𝒊𝒔é` });
        } else {
            await sock.sendMessage(sender, { video: buffer, caption: `👤 𝑴𝒆𝒔𝒔𝒂𝒈𝒆 é𝒑𝒉é𝒎è𝒓𝒆 𝒗𝒊𝒔𝒖𝒂𝒍𝒊𝒔é` });
        }
    }
};