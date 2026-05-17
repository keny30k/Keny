const config = require('../../config');

module.exports = {
    name: 'menu',
    aliases: ['help', 'cmd', 'commandes'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, configBot) {
        const menu = `
╔══════════════════════════════╗
║        𝑵𝑶𝑩𝑶𝑫𝒀-𝑴𝑫        
║     ⚡𝑩𝒚 𝑵𝑶𝑩𝑶𝑫𝒀⚡     
╚══════════════════════════════╝

▸ 𝑩𝑶𝑻 𝑰𝑵𝑭𝑶𝑹𝑴𝑨𝑻𝑰𝑶𝑵𝑺
   ➥ 𝑵𝒐𝒎: ${configBot.BOT_NAME}
   ➥ 𝑶𝒘𝒏𝒆𝒓: ${configBot.OWNER_NAME}
   ➥ 𝑪𝒐𝒏𝒕𝒂𝒄𝒕: wa.me/${configBot.OWNER_NUMBER}
   ➥ 𝑷𝒓𝒆𝒇𝒊𝒙𝒆: ${configBot.PREFIX}
   ➥ 𝑳𝒂𝒏𝒈𝒖𝒆: 𝑭𝒓𝒂𝒏ç𝒂𝒊𝒔

▸ 𝑪𝑶𝑴𝑴𝑨𝑵𝑫𝑬𝑺 𝑼𝑻𝑰𝑳𝑰𝑺𝑨𝑻𝑬𝑼𝑹
   ➥ ${configBot.PREFIX}menu
   ➥ ${configBot.PREFIX}ping
   ➥ ${configBot.PREFIX}sticker
   ➥ ${configBot.PREFIX}fancy
   ➥ ${configBot.PREFIX}joke
   ➥ ${configBot.PREFIX}meme
   ➥ ${configBot.PREFIX}lyrics
   ➥ ${configBot.PREFIX}vv
   ➥ ${configBot.PREFIX}url

▸ 𝑪𝑶𝑴𝑴𝑨𝑵𝑫𝑬𝑺 𝑨𝑫𝑴𝑰𝑵
   ➥ ${configBot.PREFIX}kick
   ➥ ${configBot.PREFIX}add
   ➥ ${configBot.PREFIX}promote
   ➥ ${configBot.PREFIX}demote
   ➥ ${configBot.PREFIX}mute
   ➥ ${configBot.PREFIX}unmute
   ➥ ${configBot.PREFIX}link
   ➥ ${configBot.PREFIX}revoke
   ➥ ${configBot.PREFIX}setname
   ➥ ${configBot.PREFIX}setdesc

▸ 𝑪𝑶𝑴𝑴𝑨𝑵𝑫𝑬𝑺 𝑶𝑾𝑵𝑬𝑹
   ➥ ${configBot.PREFIX}tagall
   ➥ ${configBot.PREFIX}broadcast
   ➥ ${configBot.PREFIX}addprem
   ➥ ${configBot.PREFIX}restart
   ➥ ${configBot.PREFIX}setprefix
   ➥ ${configBot.PREFIX}block
   ➥ ${configBot.PREFIX}autoreact

▸ 𝑳𝑰𝑬𝑵𝑺
   ➥ 𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑 1: ${config.WHATSAPP_CHANNEL1}
   ➥ 𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑 2: ${config.WHATSAPP_CHANNEL2}
   ➥ 𝑰𝒏𝒔𝒕𝒂𝒈𝒓𝒂𝒎: ${config.INSTAGRAM}

╔══════════════════════════════╗
║     ${configBot.DESCRIPTION}     
╚══════════════════════════════╝
        `;
        
        await sock.sendMessage(sender, {
            image: { url: configBot.MENU_IMAGE_URL },
            caption: menu
        });
    }
};