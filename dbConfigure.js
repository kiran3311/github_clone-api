const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');
const configPath = path.join(__dirname, 'data.json');
const dbConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
console.log('Database Configuration Loaded:', dbConfig);

const passworddecodedStr = Buffer.from(dbConfig.pass, 'base64').toString('utf8');
let sequelize;
async function runDbConnection() {
    try {
        sequelize = new Sequelize(dbConfig.serviceName, dbConfig.dbName, passworddecodedStr, {
            host: dbConfig.dbHostId,
            dialect: dbConfig.dialect,
            define: {
                timestamps: false,
                underscored: false,
            },
            logging: console.log
        });
        await sequelize.authenticate();
        console.log('Connection has been established successfully to : ', dbConfig.dbHostId, " DB: ", dbConfig.dbName, passworddecodedStr);

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
runDbConnection()

module.exports = { sequelize };