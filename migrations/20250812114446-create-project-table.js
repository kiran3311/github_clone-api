'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('PROJECT', {
      ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true,
      },
      PRODUCT: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      CLIENT: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      DATEFOLDER: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      PROJECT: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      PROJECTPATH: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      UPLOADEDBY: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      AUTHOR: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      VOL: {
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
      ISDELETEPROJECT: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('PROJECT');
  }
};

