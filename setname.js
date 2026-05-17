module.exports = {
    name: 'setname',
    aliases: ['setgroupname', 'renamegroup'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒍𝒆 𝒏𝒐𝒖𝒗𝒆𝒂𝒖 𝒏𝒐𝒎 𝒅𝒖 𝒈𝒓𝒐𝒖𝒑𝒆\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒔𝒆𝒕𝒏𝒂𝒎𝒆 𝑵𝒐𝒖𝒗𝒆𝒂𝒖 𝑵𝒐𝒎` });
            return;
        }
        
        const newName = args.join(' ');
        await sock.groupUpdateSubject(sender, newName);
        await sock.sendMessage(sender, { text: `✅ 𝑵𝒐𝒎 𝒅𝒖 𝒈𝒓𝒐𝒖𝒑𝒆 𝒄𝒉𝒂𝒏𝒈é 𝒑𝒐𝒖𝒓: ${newName}` });
    }
};