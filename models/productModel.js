const { DataTypes } = require('sequelize');
const {sequelize} = require('../dbConfigure.js');

const ProductModel = sequelize.define('PRODUCTS', {
    ID: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        unique: true,
        primaryKey: true,
        allowNull: false
    },
    PRODUCTNAME: {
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
     ISDELETEPRODUCT: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false
    },

}, {
    timestamps: false,
    hooks: {
        beforeCreate: (PRODUCTS, options) => {
            // Manually set the CREATEDAT timestamp
            PRODUCTS.CREATEDAT = new Date();
            PRODUCTS.UPDATEDAT = new Date();
        },
        beforeUpdate: (PRODUCTS, options) => {
            // Manually update the UPDATEDAT timestamp
            PRODUCTS.UPDATEDAT = new Date();
        },
    },
    tableName: 'PRODUCTS'
});



module.exports = ProductModel