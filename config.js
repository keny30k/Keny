const fs = require('fs');
require('dotenv').config();

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}

module.exports = {
    SESSION_ID: process.env.SESSION_ID || "",
    PREFIX: process.env.PREFIX || ".",
    BOT_NAME: process.env.BOT_NAME || "NOBODY-MD",
    STICKER_NAME: process.env.STICKER_NAME || "ᶠᶸᶜᵏᵧₒᵤ ☕︎ 𝒟𝐸𝒱 ✌︎㋡ 𝒩𝒪𝐵𝒪𝒟𝒴𓂃✍︎",
    OWNER_NUMBER: process.env.OWNER_NUMBER || "50955250705",
    OWNER_NAME: process.env.OWNER_NAME || "NOBODY",
    OWNER_EMAIL: "devnobody00@gmail.com",
    MODE: process.env.MODE || "private",
    ALWAYS_ONLINE: process.env.ALWAYS_ONLINE || "true",
    AUTO_STATUS_SEEN: process.env.AUTO_STATUS_SEEN || "false",
    AUTO_STATUS_REACT: process.env.AUTO_STATUS_REACT || "false",
    AUTO_STATUS_REPLY: process.env.AUTO_STATUS_REPLY || "false",
    WELCOME: process.env.WELCOME || "true",
    ANTI_LINK: process.env.ANTI_LINK || "true",
    ANTI_LINK_KICK: process.env.ANTI_LINK_KICK || "false",
    DELETE_LINKS: process.env.DELETE_LINKS || "false",
    ANTI_BAD: process.env.ANTI_BAD || "true",
    READ_MESSAGE: process.env.READ_MESSAGE || "true",
    AUTO_REACT: process.env.AUTO_REACT || "false",
    AUTO_VOICE: process.env.AUTO_VOICE || "false",
    AUTO_STICKER: process.env.AUTO_STICKER || "false",
    AUTO_REPLY: process.env.AUTO_REPLY || "false",
    AUTO_TYPING: process.env.AUTO_TYPING || "false",
    AUTO_RECORDING: process.env.AUTO_RECORDING || "false",
    READ_CMD: process.env.READ_CMD || "true",
    ANTI_VV: process.env.ANTI_VV || "true",
    MENTION_REPLY: process.env.MENTION_REPLY || "true",
    ADMIN_EVENTS: process.env.ADMIN_EVENTS || "true",
    MENU_IMAGE_URL: "https://i.postimg.cc/wT5NYFWR/IMG-5424.jpg",
    ALIVE_IMG: "https://i.postimg.cc/wT5NYFWR/IMG-5424.jpg",
    LIVE_MSG: "> *NOBODY-MD* 👤 IS ALIVE\n> *Type* : .menu",
    DESCRIPTION: "*© Powered By NOBODY*",
    CUSTOM_REACT: process.env.CUSTOM_REACT || "false",
    CUSTOM_REACT_EMOJIS: "👤,💫,⭐,✨,🌟,💎",
    ANTI_DEL_PATH: process.env.ANTI_DEL_PATH || "log",
    DEV: "50955250705",
    WHATSAPP_CHANNEL1: "https://whatsapp.com/channel/0029Vb7RrgBISTkGLiJt8G2Q",
    WHATSAPP_CHANNEL2: "https://whatsapp.com/channel/0029VbC559IId7nOl5qh4J0W",
    INSTAGRAM: "https://www.instagram.com/nobody.10k?igsh=cXRxZDAxZm52dDll&utm_source=qr"
};