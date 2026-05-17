module.exports = {
    name: 'mute',
    aliases: ['close', 'fermer', 'lock'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        try {
            await sock.groupSettingUpdate(sender, 'announcement');
            await sock.sendMessage(sender, { text: `🔒 𝑮𝒓𝒐𝒖𝒑𝒆 𝒇𝒆𝒓𝒎é\n\n𝑺𝒆𝒖𝒍𝒔 𝒍𝒆𝒔 𝒂𝒅𝒎𝒊𝒏𝒔 𝒑𝒆𝒖𝒗𝒆𝒏𝒕 𝒆𝒏𝒗𝒐𝒚𝒆𝒓 𝒅𝒆𝒔 𝒎𝒆𝒔𝒔𝒂𝒈𝒆𝒔` });
        } catch (error) {
            await sock.sendMessage(sender, { text: `❌ 𝑰𝒎𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒅𝒆 𝒇𝒆𝒓𝒎𝒆𝒓 𝒍𝒆 𝒈𝒓𝒐𝒖𝒑𝒆` });
        }
    }
};