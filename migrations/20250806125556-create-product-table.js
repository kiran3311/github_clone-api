'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('PRODUCTS', {
      ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true,
      },
      PRODUCTNAME: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      CREATEDBY: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      TOTALPROJECTS: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      CREATEDAT: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      UPDATEDAT: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      ISDELETEPRODUCT: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('PRODUCTS');
  }
};
