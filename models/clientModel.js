const { DataTypes } = require('sequelize');
const {sequelize} = require('../dbConfigure.js');

const ClientModel = sequelize.define('CLIENTS', {
    ID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        unique: true,
        primaryKey: true,
        allowNull: false
    },
    CLIENTNAME: {
        type: DataTypes.STRING,
        allowNull: true
    },
    CREATEDBY: {
        type: DataTypes.STRING,
        allowNull: true
    },
    TOTALPROJECTS: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
 
    CREATEDAT: {
        allowNull: true,
        type: DataTypes.DATE,
    },
    UPDATEDAT: {
        allowNull: true,
        type: DataTypes.DATE,
    },
     ISDELETECLIENT: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
    },

}, {
    timestamps: false,
    hooks: {
        beforeCreate: (CLIENTS, options) => {
            // Manually set the CREATEDAT timestamp
            CLIENTS.CREATEDAT = new Date();
            CLIENTS.UPDATEDAT = new Date();
        },
        beforeUpdate: (CLIENTS, options) => {
            // Manually update the UPDATEDAT timestamp
            CLIENTS.UPDATEDAT = new Date();
        },
    },
    tableName: 'CLIENTS'
});


module.exports = ClientModel