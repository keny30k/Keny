const { downloadMediaMessage } = require('@whiskeysockets/baileys');
const { Sticker, StickerTypes } = require('wa-sticker-formatter');
const fs = require('fs-extra');
const path = require('path');

module.exports = {
    name: 'sticker',
    aliases: ['s', 'stiker', 'sgif'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const quotedMsg = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        
        let mediaMessage = null;
        let isVideo = false;
        
        if (quotedMsg) {
            if (quotedMsg.imageMessage) {
                mediaMessage = quotedMsg.imageMessage;
            } else if (quotedMsg.videoMessage) {
                mediaMessage = quotedMsg.videoMessage;
                isVideo = true;
            }
        }
        
        if (!mediaMessage) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒓é𝒑𝒐𝒏𝒅𝒓𝒆 à 𝒖𝒏𝒆 𝒊𝒎𝒂𝒈𝒆 𝒐𝒖 𝒖𝒏𝒆 𝒗𝒊𝒅é𝒐 𝒂𝒗𝒆𝒄 .𝒔𝒕𝒊𝒄𝒌𝒆𝒓` });
            return;
        }
        
        const mediaPath = path.join(__dirname, '../../temp', Date.now() + (isVideo ? '.mp4' : '.jpg'));
        await fs.ensureDir(path.join(__dirname, '../../temp'));
        
        const buffer = await downloadMediaMessage(
            { message: { [isVideo ? 'videoMessage' : 'imageMessage']: mediaMessage } },
            'buffer',
            {}
        );
        
        await fs.writeFile(mediaPath, buffer);
        
        const sticker = new Sticker(mediaPath, {
            pack: config.STICKER_NAME,
            author: config.OWNER_NAME,
            type: isVideo ? StickerTypes.FULL : StickerTypes.DEFAULT,
            quality: 100
        });
        
        const stickerBuffer = await sticker.toBuffer();
        await sock.sendMessage(sender, { sticker: stickerBuffer });
        
        await fs.remove(mediaPath);
    }
};