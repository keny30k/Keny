const { formatTime } = require('../../lib/functions');

module.exports = {
    name: 'ping',
    aliases: ['pong', 'latence'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const start = Date.now();
        const sent = await sock.sendMessage(sender, { text: `🏓 𝑪𝒂𝒍𝒄𝒖𝒍 𝒅𝒆 𝒍𝒂 𝒍𝒂𝒕𝒆𝒏𝒄𝒆...` });
        const end = Date.now();
        const latency = end - start;
        
        await sock.sendMessage(sender, {
            text: `🏓 𝑷𝒐𝒏𝒈!\n\n📊 𝑳𝒂𝒕𝒆𝒏𝒄𝒆: ${latency}ms\n⏰ 𝑯𝒆𝒖𝒓𝒆: ${formatTime()}`
        });
    }
};