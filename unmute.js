module.exports = {
    name: 'unmute',
    aliases: ['open', 'ouvrir', 'unlock'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        try {
            await sock.groupSettingUpdate(sender, 'not_announcement');
            await sock.sendMessage(sender, { text: `🔓 𝑮𝒓𝒐𝒖𝒑𝒆 𝒐𝒖𝒗𝒆𝒓𝒕\n\n𝑻𝒐𝒖𝒔 𝒍𝒆𝒔 𝒎𝒆𝒎𝒃𝒓𝒆𝒔 𝒑𝒆𝒖𝒗𝒆𝒏𝒕 𝒆𝒏𝒗𝒐𝒚𝒆𝒓 𝒅𝒆𝒔 𝒎𝒆𝒔𝒔𝒂𝒈𝒆𝒔` });
        } catch (error) {
            await sock.sendMessage(sender, { text: `❌ 𝑰𝒎𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒅'𝒐𝒖𝒗𝒓𝒊𝒓 𝒍𝒆 𝒈𝒓𝒐𝒖𝒑𝒆` });
        }
    }
};