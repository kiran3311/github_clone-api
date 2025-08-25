const { DataTypes } = require('sequelize');
const { sequelize } = require('../dbConfigure.js');

const ProjectModel = sequelize.define('PROJECT', {
    ID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        unique: true,
        primaryKey: true,
        allowNull: false
    },
    PRODUCT: {
        type: DataTypes.STRING,
        allowNull: true
    },
    CLIENT: {
        type: DataTypes.STRING,
        allowNull: true
    },
    DATEFOLDER: {
        type: DataTypes.STRING,
        allowNull: true
    },
    PROJECT: {
        type: DataTypes.STRING,
        allowNull: true
    },
    PROJECTPATH: {
        type: DataTypes.STRING,
        allowNull: true
    },
    UPLOADEDBY: {
        type: DataTypes.STRING,
        allowNull: true
    },
    AUTHOR: {
        type: DataTypes.STRING,
        allowNull: true
    },
    VOL: {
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
    ISDELETEPROJECT: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
    },

}, {
    timestamps: false,
    hooks: {
        beforeCreate: (PROJECT, options) => {
            // Manually set the CREATEDAT timestamp
            PROJECT.CREATEDAT = new Date();
            PROJECT.UPDATEDAT = new Date();
        },
        beforeUpdate: (PROJECT, options) => {
            // Manually update the UPDATEDAT timestamp
            PROJECT.UPDATEDAT = new Date();
        },
    },
    tableName: 'PROJECT'
});



module.exports = ProjectModel