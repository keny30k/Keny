module.exports = {
    name: 'link',
    aliases: ['grouplink', 'invitelink'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const code = await sock.groupInviteCode(sender);
        const link = `https://chat.whatsapp.com/${code}`;
        await sock.sendMessage(sender, { text: `🔗 𝑳𝒊𝒆𝒏 𝒅𝒖 𝒈𝒓𝒐𝒖𝒑𝒆\n\n${link}` });
    }
};