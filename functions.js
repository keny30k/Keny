const moment = require('moment-timezone');
const axios = require('axios');
const config = require('../config');

async function updatePresence(sock, status) {
    try {
        await sock.sendPresenceUpdate(status, 'status@broadcast');
    } catch (error) {
        console.error('Presence update error:', error);
    }
}

async function sendMessageWithReaction(sock, to, text, reaction) {
    try {
        const sent = await sock.sendMessage(to, { text });
        if (reaction) {
            await sock.sendMessage(to, { react: { text: reaction, key: sent.key } });
        }
        return sent;
    } catch (error) {
        console.error('Send message error:', error);
    }
}

function formatTime(timezone = 'Africa/Casablanca') {
    return moment().tz(timezone).format('HH:mm:ss DD/MM/YYYY');
}

function getRandomName() {
    const names = ['👤 NOBODY', '⚡ NOBODY-MD', '💫 NOBODY'];
    return names[Math.floor(Math.random() * names.length)];
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch {
        return false;
    }
}

function extractNumber(text) {
    return text.replace(/[^0-9]/g, '');
}

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function chunkArray(array, size) {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
}

async function fetchJson(url, options = {}) {
    try {
        const response = await axios({ url, ...options, timeout: 10000 });
        return response.data;
    } catch (error) {
        console.error('Fetch error:', error.message);
        return null;
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function truncate(str, length = 50) {
    if (str.length <= length) return str;
    return str.slice(0, length) + '...';
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getMenuTemplate(botName, prefix, ownerName, ownerNumber, description, whatsappChannel1, whatsappChannel2, instagram) {
    return `
╔══════════════════════════════╗
║        ${botName}        
║     ⚡𝑩𝒚 ${ownerName}⚡     
╚══════════════════════════════╝

▸ 𝑩𝑶𝑻 𝑰𝑵𝑭𝑶𝑹𝑴𝑨𝑻𝑰𝑶𝑵𝑺
   ➥ 𝑵𝒐𝒎: ${botName}
   ➥ 𝑶𝒘𝒏𝒆𝒓: ${ownerName}
   ➥ 𝑪𝒐𝒏𝒕𝒂𝒄𝒕: wa.me/${ownerNumber}
   ➥ 𝑷𝒓𝒆𝒇𝒊𝒙𝒆: ${prefix}
   ➥ 𝑳𝒂𝒏𝒈𝒖𝒆: 𝑭𝒓𝒂𝒏ç𝒂𝒊𝒔

▸ 𝑪𝑶𝑴𝑴𝑨𝑵𝑫𝑬𝑺 𝑼𝑻𝑰𝑳𝑰𝑺𝑨𝑻𝑬𝑼𝑹
   ➥ ${prefix}menu
   ➥ ${prefix}ping
   ➥ ${prefix}sticker
   ➥ ${prefix}fancy
   ➥ ${prefix}joke
   ➥ ${prefix}meme
   ➥ ${prefix}lyrics
   ➥ ${prefix}vv
   ➥ ${prefix}url

▸ 𝑪𝑶𝑴𝑴𝑨𝑵𝑫𝑬𝑺 𝑨𝑫𝑴𝑰𝑵
   ➥ ${prefix}kick
   ➥ ${prefix}add
   ➥ ${prefix}promote
   ➥ ${prefix}demote
   ➥ ${prefix}mute
   ➥ ${prefix}unmute
   ➥ ${prefix}link
   ➥ ${prefix}revoke
   ➥ ${prefix}setname
   ➥ ${prefix}setdesc

▸ 𝑪𝑶𝑴𝑴𝑨𝑵𝑫𝑬𝑺 𝑶𝑾𝑵𝑬𝑹
   ➥ ${prefix}tagall
   ➥ ${prefix}broadcast
   ➥ ${prefix}addprem
   ➥ ${prefix}restart
   ➥ ${prefix}setprefix
   ➥ ${prefix}block
   ➥ ${prefix}autoreact

▸ 𝑳𝑰𝑬𝑵𝑺
   ➥ 𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑 1: ${whatsappChannel1}
   ➥ 𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑 2: ${whatsappChannel2}
   ➥ 𝑰𝒏𝒔𝒕𝒂𝒈𝒓𝒂𝒎: ${instagram}

╔══════════════════════════════╗
║     ${description}     
╚══════════════════════════════╝
    `;
}

async function uploadToUrl(buffer, type) {
    try {
        const formData = new FormData();
        formData.append('file', new Blob([buffer]), `file.${type === 'video' ? 'mp4' : 'jpg'}`);
        
        const response = await fetch('https://tmp.ninja/api/upload', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result && result.url) {
            return result.url;
        }
        
        const base64 = buffer.toString('base64');
        return `data:${type === 'video' ? 'video/mp4' : 'image/jpeg'};base64,${base64}`;
    } catch (error) {
        console.error('Upload error:', error);
        return null;
    }
}

module.exports = {
    updatePresence,
    sendMessageWithReaction,
    formatTime,
    getRandomName,
    formatNumber,
    sleep,
    isValidUrl,
    extractNumber,
    getRandomElement,
    chunkArray,
    fetchJson,
    capitalizeFirst,
    truncate,
    escapeRegex,
    getMenuTemplate,
    uploadToUrl
};