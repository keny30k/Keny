module.exports = {
    name: 'meme',
    aliases: ['mèmes', 'humourimg'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const memes = [
            "https://i.imgflip.com/8k0s0a.jpg",
            "https://i.imgflip.com/8jzzjv.jpg",
            "https://i.imgflip.com/8k2x0z.jpg",
            "https://i.imgflip.com/8jzztv.jpg",
            "https://i.imgflip.com/8k0s2a.jpg"
        ];
        
        const randomMeme = memes[Math.floor(Math.random() * memes.length)];
        
        await sock.sendMessage(sender, {
            image: { url: randomMeme },
            caption: `╔══════════════════════════════╗\n║           𝑴𝑬𝑴𝑬            \n╚══════════════════════════════╝\n\n▸ 𝑴è𝒎𝒆 𝒂𝒖𝒕𝒉𝒆𝒏𝒕𝒊𝒒𝒖𝒆 𝒑𝒐𝒖𝒓 𝒗𝒐𝒖𝒔!\n\n╔══════════════════════════════╗\n║     👤 ${config.BOT_NAME}     \n╚══════════════════════════════╝`
        });
    }
};