module.exports = {
    name: 'fancy',
    aliases: ['f', 'stylish'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒖𝒏 𝒕𝒆𝒙𝒕𝒆 à 𝒔𝒕𝒚𝒍𝒊𝒔𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒇𝒂𝒏𝒄𝒚 𝑩𝒐𝒏𝒋𝒐𝒖𝒓` });
            return;
        }
        
        const text = args.join(' ');
        
        const styles = {
            '𝑵𝒐𝒓𝒎𝒂𝒍': text,
            '𝑩𝒐𝒍𝒅': text.split('').map(c => c.toUpperCase()).join(''),
            '𝑺𝒎𝒂𝒍𝒍': text.toLowerCase(),
            '𝑹𝒆𝒗𝒆𝒓𝒔𝒆': text.split('').reverse().join(''),
            '𝑼𝒑𝒑𝒆𝒓𝒄𝒂𝒔𝒆': text.toUpperCase(),
            '𝑳𝒐𝒘𝒆𝒓𝒄𝒂𝒔𝒆': text.toLowerCase()
        };
        
        let response = `╔══════════════════════════════╗\n║        𝑻𝑬𝑿𝑻𝑬 𝑺𝑻𝒀𝑳𝑰𝑺𝑬        \n╚══════════════════════════════╝\n\n`;
        
        for (const [style, styledText] of Object.entries(styles)) {
            response += `▸ ${style}\n   ➥ ${styledText}\n\n`;
        }
        
        response += `╔══════════════════════════════╗\n║     ${config.DESCRIPTION}     \n╚══════════════════════════════╝`;
        
        await sock.sendMessage(sender, { text: response });
    }
};