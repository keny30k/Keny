// NOBODY-MD - WhatsApp Bot
// @ Created by NOBODY

const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>NOBODY-MD</title>
            <style>
                body {
                    font-family: 'Arial', sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    display: flex;
                    justify-content: center;
                    align-items: center;		
                    height: 100vh;
                    margin: 0;
                }
                .container {
                    text-align: center;
                    color: white;
                }
                .logo {
                    width: 200px;
                    border-radius: 50%;
                    margin-bottom: 20px;
                    box-shadow: 0 0 30px rgba(0,0,0,0.3);
                }
                h1 { font-size: 3em; margin: 0; }
                .status {
                    background: rgba(0,0,0,0.3);
                    padding: 10px 20px;
                    border-radius: 50px;
                    display: inline-block;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <img src="https://i.postimg.cc/wT5NYFWR/IMG-5424.jpg" class="logo" alt="NOBODY-MD">
                <h1>NOBODY-MD</h1>
                <p>Advanced WhatsApp Bot</p>
                <div class="status">
                    🟢 Bot is running | Version 2.0.0
                </div>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`✅ Web server running on port ${port}`);
});

const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    makeInMemoryStore
} = require('@whiskeysockets/baileys');
const Pino = require('pino');
const fs = require('fs-extra');
const path = require('path');
const config = require('./config');
const { handleCommand, loadCommands, commands } = require('./lib/handler');
const { updatePresence, sendMessageWithReaction } = require('./lib/functions');
const { AutoReactConfig } = require('./lib/database');

const logger = Pino({ level: 'silent' });
const store = makeInMemoryStore({ logger });

let sock;
let retryCount = 0;
const MAX_RETRIES = 5;
let autoReactStatus = false;
let targetChannel = '';
let reactionEmojis = ['❤️', '🔥', '✨', '💫', '⭐', '👍'];

async function loadAutoReactConfig() {
    try {
        const configData = await AutoReactConfig.findOne({ where: { id: 1 } });
        if (configData) {
            autoReactStatus = configData.status;
            targetChannel = configData.channelId;
            reactionEmojis = configData.emojis.split(',');
        }
    } catch (error) {
        console.error('Error loading autoReact config:', error);
    }
}

async function saveAutoReactStatus(status) {
    try {
        await AutoReactConfig.upsert({ id: 1, status, channelId: targetChannel, emojis: reactionEmojis.join(',') });
        autoReactStatus = status;
    } catch (error) {
        console.error('Error saving autoReact status:', error);
    }
}

async function saveAutoReactChannel(channelId) {
    try {
        await AutoReactConfig.upsert({ id: 1, status: autoReactStatus, channelId, emojis: reactionEmojis.join(',') });
        targetChannel = channelId;
    } catch (error) {
        console.error('Error saving autoReact channel:', error);
    }
}

async function saveAutoReactEmojis(emojis) {
    try {
        await AutoReactConfig.upsert({ id: 1, status: autoReactStatus, channelId: targetChannel, emojis: emojis.join(',') });
        reactionEmojis = emojis;
    } catch (error) {
        console.error('Error saving autoReact emojis:', error);
    }
}

function getReactionEmoji() {
    return reactionEmojis[Math.floor(Math.random() * reactionEmojis.length)];
}

async function connectToWhatsApp() {
    const { version } = await fetchLatestBaileysVersion();
    const { state, saveCreds } = await useMultiFileAuthState('./sessions');

    sock = makeWASocket({
        version,
        logger,
        auth: state,
        printQRInTerminal: true,
        browser: ['NOBODY-MD', 'Chrome', '2.0.0'],
        syncFullHistory: false,
        markOnlineOnConnect: config.ALWAYS_ONLINE === 'true',
        generateHighQualityLinkPreview: true
    });

    store.bind(sock.ev);

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            console.log('\n📱 SCAN THIS QR CODE WITH WHATSAPP:\n');
            const qrCode = require('qrcode-terminal');
            qrCode.generate(qr, { small: true });
            console.log('\n🔄 Waiting for connection...\n');
        }

        if (connection === 'open') {
            console.log('✅ NOBODY-MD Connected Successfully!');
            retryCount = 0;
            
            const statusMsg = `┌─── *${config.BOT_NAME}* ───┐
│ ✅ Bot connecté avec succès
│ 👤 Nom: ${config.BOT_NAME}
│ 👑 Owner: ${config.OWNER_NAME}
│ 📧 Email: devnobody00@gmail.com
│ 📝 Prefix: ${config.PREFIX}
└───────────────┘`;
            
            console.log(statusMsg);
            
            if (config.ALWAYS_ONLINE === 'true') {
                await updatePresence(sock, 'available');
            }
        }

        if (connection === 'close') {
            const statusCode = lastDisconnect?.error?.output?.statusCode;
            const reason = lastDisconnect?.error?.message || 'Unknown error';
            
            if (statusCode === DisconnectReason.loggedOut || reason.includes('logged out')) {
                console.log('❌ Session logged out. Deleting sessions...');
                await fs.remove('./sessions');
                console.log('🔄 Restarting to generate new QR...');
                process.exit(0);
            } else {
                if (retryCount < MAX_RETRIES) {
                    retryCount++;
                    console.log(`⚠️ Connection closed. Retrying (${retryCount}/${MAX_RETRIES})...`);
                    setTimeout(() => connectToWhatsApp(), 5000 * retryCount);
                } else {
                    console.log('❌ Max retries reached. Exiting...');
                    process.exit(1);
                }
            }
        }
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async ({ messages, type }) => {
        if (type !== 'notify') return;
        
        const msg = messages[0];
        if (!msg.message) return;
        
        await handleCommand(sock, msg, config);
        
        const sender = msg.key.remoteJid;
        const fromMe = msg.key.fromMe;
        
        if (autoReactStatus && targetChannel && sender === targetChannel && !fromMe) {
            try {
                const emoji = getReactionEmoji();
                await sock.sendMessage(sender, {
                    react: {
                        text: emoji,
                        key: msg.key
                    }
                });
                console.log(`✅ Auto-react on channel: ${emoji}`);
            } catch (error) {
                console.error('Auto-react error:', error);
            }
        }
    });

    sock.ev.on('group-participants.update', async (update) => {
        if (config.WELCOME === 'true') {
            const { id, participants, action } = update;
            
            for (const participant of participants) {
                let text = '';
                if (action === 'add') {
                    text = `👤 *${participant.split('@')[0]}* a rejoint le groupe\n✨ Bienvenue dans ${config.BOT_NAME}!`;
                } else if (action === 'remove') {
                    text = `👤 *${participant.split('@')[0]}* a quitté le groupe\n👋 Au revoir!`;
                }
                
                if (text) {
                    await sock.sendMessage(id, { text });
                }
            }
        }
    });
}

async function loadCommandsAndStart() {
    await loadCommands();
    await loadAutoReactConfig();
    console.log(`✅ ${commands.size} commandes chargées`);
    connectToWhatsApp();
}

loadCommandsAndStart();

module.exports = {
    saveAutoReactStatus,
    saveAutoReactChannel,
    saveAutoReactEmojis,
    getReactionEmoji,
    autoReactStatus,
    targetChannel,
    reactionEmojis
};