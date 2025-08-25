'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('CLIENTS', {
      ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true,
      },
      CLIENTNAME: {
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
      ISDELETECLIENT: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('CLIENTS');
  }
};

