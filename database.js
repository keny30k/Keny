const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'),
    logging: false
});

const PremiumUser = sequelize.define('PremiumUser', {
    jid: { type: DataTypes.STRING, primaryKey: true },
    expiresAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

const MutedGroup = sequelize.define('MutedGroup', {
    groupId: { type: DataTypes.STRING, primaryKey: true },
    mutedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

const CustomPrefix = sequelize.define('CustomPrefix', {
    groupId: { type: DataTypes.STRING, primaryKey: true },
    prefix: { type: DataTypes.STRING(5), defaultValue: '.' }
});

const BlockedUser = sequelize.define('BlockedUser', {
    jid: { type: DataTypes.STRING, primaryKey: true },
    reason: { type: DataTypes.STRING },
    blockedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

const AntiDelete = sequelize.define('AntiDelete', {
    messageId: { type: DataTypes.STRING, primaryKey: true },
    chatId: { type: DataTypes.STRING, allowNull: false },
    sender: { type: DataTypes.STRING, allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
    type: { type: DataTypes.STRING, defaultValue: 'text' },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

const Stats = sequelize.define('Stats', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    command: { type: DataTypes.STRING, allowNull: false },
    userId: { type: DataTypes.STRING },
    count: { type: DataTypes.INTEGER, defaultValue: 1 },
    lastUsed: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

const AutoReactConfig = sequelize.define('AutoReactConfig', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    status: { type: DataTypes.BOOLEAN, defaultValue: false },
    channelId: { type: DataTypes.STRING, defaultValue: '' },
    emojis: { type: DataTypes.STRING, defaultValue: '❤️,🔥,✨,💫,⭐,👍' }
});

async function initDatabase() {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('✅ Base de données initialisée');
}

module.exports = {
    sequelize,
    PremiumUser,
    MutedGroup,
    CustomPrefix,
    BlockedUser,
    AntiDelete,
    Stats,
    AutoReactConfig,
    initDatabase
};