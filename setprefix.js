const { CustomPrefix } = require('../../lib/database');

module.exports = {
    name: 'setprefix',
    aliases: ['setprefix', 'changeprefix'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            const currentPrefix = await CustomPrefix.findOne({ where: { groupId: sender } });
            const prefix = currentPrefix ? currentPrefix.prefix : config.PREFIX;
            await sock.sendMessage(sender, { text: `📝 𝑷𝒓é𝒇𝒊𝒙𝒆 𝒂𝒄𝒕𝒖𝒆𝒍: ${prefix}\n\n𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒔𝒆𝒕𝒑𝒓𝒆𝒇𝒊𝒙 !` });
            return;
        }
        
        const newPrefix = args[0];
        
        await CustomPrefix.upsert({
            groupId: sender,
            prefix: newPrefix
        });
        
        await sock.sendMessage(sender, { text: `✅ 𝑷𝒓é𝒇𝒊𝒙𝒆 𝒄𝒉𝒂𝒏𝒈é 𝒑𝒐𝒖𝒓: ${newPrefix}` });
    }
};