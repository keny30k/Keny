const axios = require('axios');

module.exports = {
    name: 'lyrics',
    aliases: ['paroles', 'songlyrics'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒍𝒆 𝒏𝒐𝒎 𝒅𝒆 𝒍𝒂 𝒄𝒉𝒂𝒏𝒔𝒐𝒏\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒍𝒚𝒓𝒊𝒄𝒔 𝑺𝒉𝒂𝒑𝒆 𝒐𝒇 𝒀𝒐𝒖` });
            return;
        }
        
        const song = args.join(' ');
        
        await sock.sendMessage(sender, { text: `🔍 𝑹𝒆𝒄𝒉𝒆𝒓𝒄𝒉𝒆 𝒅𝒆𝒔 𝒑𝒂𝒓𝒐𝒍𝒆𝒔 𝒑𝒐𝒖𝒓 "${song}"...` });
        
        try {
            const response = await axios.get(`https://api.lyrics.ovh/v1/${encodeURIComponent(song.split(' - ')[0] || song)}/${encodeURIComponent(song.split(' - ')[1] || '')}`);
            
            if (response.data.lyrics) {
                const lyrics = response.data.lyrics.length > 4000 
                    ? response.data.lyrics.substring(0, 4000) + '\n\n... 𝑷𝒂𝒓𝒐𝒍𝒆𝒔 𝒕𝒓𝒐𝒏𝒒𝒖é𝒆𝒔' 
                    : response.data.lyrics;
                
                await sock.sendMessage(sender, {
                    text: `╔══════════════════════════════╗\n║          𝑷𝑨𝑹𝑶𝑳𝑬𝑺          \n╚══════════════════════════════╝\n\n▸ ${song}\n\n${lyrics}\n\n╔══════════════════════════════╗\n║     👤 ${config.BOT_NAME}     \n╚══════════════════════════════╝`
                });
            } else {
                await sock.sendMessage(sender, { text: `❌ 𝑷𝒂𝒓𝒐𝒍𝒆𝒔 𝒏𝒐𝒏 𝒕𝒓𝒐𝒖𝒗é𝒆𝒔 𝒑𝒐𝒖𝒓 𝒄𝒆𝒕𝒕𝒆 𝒄𝒉𝒂𝒏𝒔𝒐𝒏` });
            }
        } catch (error) {
            await sock.sendMessage(sender, { text: `❌ 𝑰𝒎𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒅𝒆 𝒕𝒓𝒐𝒖𝒗𝒆𝒓 𝒍𝒆𝒔 𝒑𝒂𝒓𝒐𝒍𝒆𝒔` });
        }
    }
};