module.exports = {
    name: 'revoke',
    aliases: ['resetlink', 'newlink'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        await sock.groupRevokeInvite(sender);
        const code = await sock.groupInviteCode(sender);
        const link = `https://chat.whatsapp.com/${code}`;
        await sock.sendMessage(sender, { text: `🔄 𝑵𝒐𝒖𝒗𝒆𝒂𝒖 𝒍𝒊𝒆𝒏 𝒈é𝒏é𝒓é\n\n${link}` });
    }
};