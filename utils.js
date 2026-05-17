const moment = require('moment-timezone');
const axios = require('axios');

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function formatTime(timezone = 'Africa/Casablanca') {
    return moment().tz(timezone).format('HH:mm:ss DD/MM/YYYY');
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

function generateRandomId(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function isNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
}

function splitMessage(text, maxLength = 4000) {
    if (text.length <= maxLength) return [text];
    
    const parts = [];
    let currentPart = '';
    const lines = text.split('\n');
    
    for (const line of lines) {
        if (currentPart.length + line.length + 1 > maxLength) {
            parts.push(currentPart);
            currentPart = line;
        } else {
            currentPart += (currentPart ? '\n' : '') + line;
        }
    }
    
    if (currentPart) parts.push(currentPart);
    return parts;
}

module.exports = {
    formatNumber,
    formatTime,
    sleep,
    isValidUrl,
    extractNumber,
    getRandomElement,
    chunkArray,
    fetchJson,
    capitalizeFirst,
    truncate,
    escapeRegex,
    generateRandomId,
    formatBytes,
    isNumber,
    splitMessage
};