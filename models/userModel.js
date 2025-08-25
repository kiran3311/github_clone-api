const { DataTypes } = require('sequelize');
const {sequelize} = require('../dbConfigure.js');

const UserModel = sequelize.define('USERS', {
    ID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        unique: true,
        primaryKey: true,
        allowNull: false
    },
    FULLNAME: {
        type: DataTypes.STRING,
        allowNull: true
    },
    USERNAME: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    EMPCODE: {
        type: DataTypes.STRING,
        allowNull: true
    },
    PASSWORD: {
        type: DataTypes.STRING,
        allowNull: true
    },
    ROLE: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: "user"
    },
    ALLOWACCESS: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
    },
    CREATEDAT: {
        allowNull: true,
        type: DataTypes.DATE,
    },
    UPDATEDAT: {
        allowNull: true,
        type: DataTypes.DATE,
    },
     ISDELETEUSER: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
    },
    SESSION_TOKEN: {
    type: DataTypes.STRING,
    allowNull: true,
}
}, {
    timestamps: false,
    hooks: {
        beforeCreate: (USERS, options) => {
            // Manually set the CREATEDAT timestamp
            USERS.CREATEDAT = new Date();
            USERS.UPDATEDAT = new Date();
        },
        beforeUpdate: (USERS, options) => {
            // Manually update the UPDATEDAT timestamp
            USERS.UPDATEDAT = new Date();
        },
    },
    tableName: 'USERS'
});



module.exports = UserModel