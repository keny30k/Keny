module.exports = {
    name: 'add',
    aliases: ['ajouter', 'invite'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        if (!args.length) {
            await sock.sendMessage(sender, { text: `❌ 𝑽𝒆𝒖𝒊𝒍𝒍𝒆𝒛 𝒇𝒐𝒖𝒓𝒏𝒊𝒓 𝒍𝒆 𝒏𝒖𝒎é𝒓𝒐 à 𝒂𝒋𝒐𝒖𝒕𝒆𝒓\n\n📝 𝑬𝒙𝒆𝒎𝒑𝒍𝒆: .𝒂𝒅𝒅 50912345678` });
            return;
        }
        
        let number = args[0].replace(/[^0-9]/g, '');
        if (!number.startsWith('509')) number = '509' + number;
        
        const jid = number + '@s.whatsapp.net';
        
        try {
            await sock.groupParticipantsUpdate(sender, [jid], 'add');
            await sock.sendMessage(sender, { text: `✅ ${number} 𝒂 é𝒕é 𝒂𝒋𝒐𝒖𝒕é 𝒂𝒖 𝒈𝒓𝒐𝒖𝒑𝒆` });
        } catch (error) {
            await sock.sendMessage(sender, { text: `❌ 𝑰𝒎𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒅'𝒂𝒋𝒐𝒖𝒕𝒆𝒓 𝒄𝒆 𝒏𝒖𝒎é𝒓𝒐. 𝑽é𝒓𝒊𝒇𝒊𝒆𝒛 𝒒𝒖'𝒊𝒍 𝒆𝒔𝒕 𝒗𝒂𝒍𝒊𝒅𝒆.` });
        }
    }
};