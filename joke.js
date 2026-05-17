module.exports = {
    name: 'joke',
    aliases: ['blague', 'humour'],
    async execute(sock, msg, args, sender, isGroup, senderNumber, fromMe, config) {
        const jokes = [
            "Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau.",
            "Que dit une mère à son fils quand il mange trop ? 'Ça va te rester sur l'estomac, mon fils.'",
            "Pourquoi les éléphants ne jouent-ils pas aux échecs ? Parce qu'ils ne savent pas coder.",
            "Quel est le comble pour un électricien ? De ne pas être au courant.",
            "Pourquoi les squelettes ne se battent-ils pas ? Parce qu'ils n'ont pas les tripes.",
            "Que fait une fraise sur un cheval ? Elle fait de la confiture.",
            "Pourquoi les chatons sont-ils de mauvais joueurs d'échecs ? Parce qu'ils laissent toujours leurs empreintes sur le plateau."
        ];
        
        const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
        
        await sock.sendMessage(sender, {
            text: `╔══════════════════════════════╗\n║           𝑩𝑳𝑨𝑮𝑼𝑬           \n╚══════════════════════════════╝\n\n▸ ${randomJoke}\n\n╔══════════════════════════════╗\n║     👤 ${config.BOT_NAME}     \n╚══════════════════════════════╝`
        });
    }
};