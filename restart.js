module.exports = {
    name: 'restart',
    aliases: ['reboot', 'reset'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        await sock.sendMessage(sender, { text: `🔄 𝑹𝒆𝒅é𝒎𝒂𝒓𝒓𝒂𝒈𝒆 𝒅𝒖 𝒃𝒐𝒕...` });
        process.exit(0);
    }
};