module.exports = {
    name: 'broadcast',
    aliases: ['bc', 'broadcastall'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒖𝒏 𝒎𝒆𝒔𝒔𝒂𝒈𝒆 à 𝒅𝒊𝒇𝒇𝒖𝒔𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒃𝒓𝒐𝒂𝒅𝒄𝒂𝒔𝒕 𝑩𝒐𝒏𝒋𝒐𝒖𝒓 à 𝒕𝒐𝒖𝒔` });
            return;
        }
        
        const message = args.join(' ');
        const chats = await sock.groupFetchAllParticipating();
        let count = 0;
        
        await sock.sendMessage(sender, { text: `🔄 𝑫𝒊𝒇𝒇𝒖𝒔𝒊𝒐𝒏 𝒆𝒏 𝒄𝒐𝒖𝒓𝒔...` });
        
        for (const [groupId, group] of Object.entries(chats)) {
            try {
                await sock.sendMessage(groupId, { text: `📢 𝑩𝑹𝑶𝑨𝑫𝑪𝑨𝑺𝑻\n\n${message}\n\n---\n👑 ${config.OWNER_NAME}` });
                count++;
                await new Promise(resolve => setTimeout(resolve, 1000));
            } catch (error) {
                console.error(`Failed to send to ${groupId}`);
            }
        }
        
        await sock.sendMessage(sender, { text: `✅ 𝑴𝒆𝒔𝒔𝒂𝒈𝒆 𝒅𝒊𝒇𝒇𝒖𝒔é 𝒅𝒂𝒏𝒔 ${count} 𝒈𝒓𝒐𝒖𝒑𝒆𝒔` });
    }
};