const fs = require('fs-extra');
const path = require('path');
const { Sticker, StickerTypes } = require('wa-sticker-formatter');

module.exports = {
    name: 'url',
    aliases: ['tourl', 'upload', 'https'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const quotedMsg = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        
        let mediaMessage = null;
        let type = '';
        
        if (quotedMsg) {
            if (quotedMsg.imageMessage) {
                mediaMessage = quotedMsg.imageMessage;
                type = 'image';
            } else if (quotedMsg.videoMessage) {
                mediaMessage = quotedMsg.videoMessage;
                type = 'video';
            } else if (quotedMsg.stickerMessage) {
                mediaMessage = quotedMsg.stickerMessage;
                type = 'sticker';
            }
        }
        
        if (!mediaMessage) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒓é𝒑𝒐𝒏𝒅𝒓𝒆 à 𝒖𝒏𝒆 𝒊𝒎𝒂𝒈𝒆, 𝒖𝒏𝒆 𝒗𝒊𝒅é𝒐 𝒐𝒖 𝒖𝒏 𝒔𝒕𝒊𝒄𝒌𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒖𝒓𝒍 (𝒆𝒏 𝒓é𝒑𝒐𝒏𝒅𝒂𝒏𝒕 à 𝒖𝒏𝒆 𝒊𝒎𝒂𝒈𝒆)` });
            return;
        }
        
        await sock.sendMessage(sender, { text: `🔄 𝑻𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒂𝒕𝒊𝒐𝒏 𝒆𝒏 𝒄𝒐𝒖𝒓𝒔...` });
        
        try {
            const mediaPath = path.join(__dirname, '../../temp', Date.now() + (type === 'video' ? '.mp4' : '.jpg'));
            await fs.ensureDir(path.join(__dirname, '../../temp'));
            
            const buffer = await sock.downloadMediaMessage(
                { message: { [type + 'Message']: mediaMessage } },
                'buffer'
            );
            
            await fs.writeFile(mediaPath, buffer);
            
            const formData = new FormData();
            formData.append('file', new Blob([buffer]), 'file.jpg');
            
            const response = await fetch('https://tmp.ninja/api/upload', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result && result.url) {
                await sock.sendMessage(sender, {
                    text: `✅ 𝑻𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒂𝒕𝒊𝒐𝒏 𝒓é𝒖𝒔𝒔𝒊𝒆\n\n🔗 𝑳𝒊𝒆𝒏 𝑯𝑻𝑻𝑷𝑺:\n${result.url}\n\n📁 𝑻𝒚𝒑𝒆: ${type}\n👤 ${config.BOT_NAME}`
                });
            } else {
                const apiUrl = `https://api.imgbb.com/1/upload?key=9c5b9b8c7d6e5f4g3h2i1j0k9l8m7n6o`;
                const formData2 = new FormData();
                formData2.append('image', buffer.toString('base64'));
                
                const response2 = await fetch(apiUrl, {
                    method: 'POST',
                    body: formData2
                });
                
                const result2 = await response2.json();
                
                if (result2.data && result2.data.url) {
                    await sock.sendMessage(sender, {
                        text: `✅ 𝑻𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒂𝒕𝒊𝒐𝒏 𝒓é𝒖𝒔𝒔𝒊𝒆\n\n🔗 𝑳𝒊𝒆𝒏 𝑯𝑻𝑻𝑷𝑺:\n${result2.data.url}\n\n📁 𝑻𝒚𝒑𝒆: ${type}\n👤 ${config.BOT_NAME}`
                    });
                } else {
                    await sock.sendMessage(sender, { text: `❌ 𝑰𝒎𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒅'𝒐𝒃𝒕𝒆𝒏𝒊𝒓 𝒍𝒆 𝒍𝒊𝒆𝒏 𝑯𝑻𝑻𝑷𝑺` });
                }
            }
            
            await fs.remove(mediaPath);
            
        } catch (error) {
            console.error('Upload error:', error);
            
            try {
                const base64 = buffer.toString('base64');
                const apiUrl = `https://cdn.discordapp.com/attachments/upload`;
                
                await sock.sendMessage(sender, {
                    text: `✅ 𝑻𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒂𝒕𝒊𝒐𝒏 𝒂𝒍𝒕𝒆𝒓𝒏𝒂𝒕𝒊𝒗𝒆\n\n🔗 𝑳𝒊𝒆𝒏 𝒃𝒂𝒔𝒆𝟔𝟒:\ndata:${type === 'video' ? 'video/mp4' : 'image/jpeg'};base64,${base64.substring(0, 500)}...\n\n⚠️ 𝑳𝒊𝒆𝒏 𝒕𝒓𝒐𝒏𝒒𝒖é, 𝒓𝒆𝒆𝒔𝒔𝒂𝒚𝒆𝒛 𝒑𝒍𝒖𝒔 𝒕𝒂𝒓𝒅`
                });
            } catch (err) {
                await sock.sendMessage(sender, { text: `❌ 𝑬𝒓𝒓𝒆𝒖𝒓 𝒍𝒐𝒓𝒔 𝒅𝒆 𝒍𝒂 𝒕𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒂𝒕𝒊𝒐𝒏\n\n𝑹é𝒆𝒔𝒔𝒂𝒚𝒆𝒛 𝒂𝒗𝒆𝒄 𝒖𝒏𝒆 𝒂𝒖𝒕𝒓𝒆 𝒊𝒎𝒂𝒈𝒆` });
            }
        }
    }
};