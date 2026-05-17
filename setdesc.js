module.exports = {
    name: 'setdesc',
    aliases: ['setdescription', 'setdescr'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒍𝒂 𝒏𝒐𝒖𝒗𝒆𝒍𝒍𝒆 𝒅𝒆𝒔𝒄𝒓𝒊𝒑𝒕𝒊𝒐𝒏\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒔𝒆𝒕𝒅𝒆𝒔𝒄 𝑵𝒐𝒖𝒗𝒆𝒍𝒍𝒆 𝒅𝒆𝒔𝒄𝒓𝒊𝒑𝒕𝒊𝒐𝒏` });
            return;
        }
        
        const newDesc = args.join(' ');
        await sock.groupUpdateDescription(sender, newDesc);
        await sock.sendMessage(sender, { text: `✅ 𝑫𝒆𝒔𝒄𝒓𝒊𝒑𝒕𝒊𝒐𝒏 𝒅𝒖 𝒈𝒓𝒐𝒖𝒑𝒆 𝒎𝒊𝒔𝒆 à 𝒋𝒐𝒖𝒓` });
    }
};